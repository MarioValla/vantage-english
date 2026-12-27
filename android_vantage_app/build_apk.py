"""
build_apk.py — Compila y firma VantageEnglish.apk usando el toolchain Android local
(~/.delta_android_toolchain) y genera apk_meta.json + version.json para auto-update OTA.
"""
from __future__ import annotations

import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import time
import zipfile

APP_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = APP_DIR.parent
OUT_APK = PROJECT_ROOT / "VantageEnglish.apk"

TOOLCHAIN_DIR = Path.home() / ".delta_android_toolchain"
JDK_DIR = TOOLCHAIN_DIR / "jdk"
SDK_DIR = TOOLCHAIN_DIR / "sdk"
BUILD_DIR = APP_DIR / "build"
KEYSTORE = TOOLCHAIN_DIR / "vantage_release.keystore"


def find_jdk_home() -> Path:
    for p in JDK_DIR.rglob("javac.exe"):
        return p.parent.parent
    raise RuntimeError(f"No se encontró javac.exe en {JDK_DIR}")


def create_launcher_icon() -> Path:
    res_dir = APP_DIR / "res" / "mipmap-xxhdpi"
    res_dir.mkdir(parents=True, exist_ok=True)
    icon_path = res_dir / "ic_launcher.png"
    from PIL import Image, ImageDraw

    size = 192
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    # Rounded royal blue icon background (#1D4ED8)
    draw.rounded_rectangle((6, 6, size - 6, size - 6), radius=42, fill=(29, 78, 216, 255), outline=(96, 165, 250, 140), width=4)
    # Bold white V emblem
    draw.polygon(
        [(44, 52), (70, 52), (96, 118), (122, 52), (148, 52), (108, 148), (84, 148)],
        fill=(255, 255, 255, 255),
    )
    # Emerald mastery spark
    draw.ellipse((82, 26, 110, 54), fill=(16, 185, 129, 255), outline=(255, 255, 255, 220), width=3)
    img.save(icon_path, "PNG")
    return icon_path


def build_apk() -> None:
    jdk_home = find_jdk_home()
    create_launcher_icon()

    version_code = 400000000 + (int(time.time() // 10) % 100000000)
    version_name = "4.0." + time.strftime("%m%d%H%M")
    manifest_path = APP_DIR / "AndroidManifest.xml"
    m_txt = manifest_path.read_text(encoding="utf-8")
    m_txt = re.sub(r'android:versionCode="\d+"', f'android:versionCode="{version_code}"', m_txt)
    m_txt = re.sub(r'android:versionName="[^"]+"', f'android:versionName="{version_name}"', m_txt)
    manifest_path.write_text(m_txt, encoding="utf-8")

    if BUILD_DIR.exists():
        shutil.rmtree(BUILD_DIR)
    gen_dir = BUILD_DIR / "gen"
    obj_dir = BUILD_DIR / "obj"
    dex_dir = BUILD_DIR / "dex"
    flat_zip = BUILD_DIR / "res.zip"
    for d in (gen_dir, obj_dir, dex_dir):
        d.mkdir(parents=True, exist_ok=True)

    bt = SDK_DIR / "build-tools" / "35.0.0"
    if not bt.exists():
        bt = SDK_DIR / "build-tools" / "34.0.0"
    aapt2 = bt / "aapt2.exe"
    d8 = bt / "d8.bat"
    zipalign = bt / "zipalign.exe"
    apksigner = bt / "apksigner.bat"
    android_jar = SDK_DIR / "platforms" / "android-34" / "android.jar"
    javac = jdk_home / "bin" / "javac.exe"
    keytool = jdk_home / "bin" / "keytool.exe"

    env = os.environ.copy()
    env["JAVA_HOME"] = str(jdk_home)
    env["ANDROID_HOME"] = str(SDK_DIR)
    env["PATH"] = f"{jdk_home / 'bin'};{env.get('PATH', '')}"

    # 1. Compile resources
    subprocess.run([str(aapt2), "compile", "--dir", str(APP_DIR / "res"), "-o", str(flat_zip)], env=env, check=True)

    # 2. Link & generate R.java
    unaligned_apk = BUILD_DIR / "unaligned.apk"
    subprocess.run(
        [
            str(aapt2), "link",
            "-o", str(unaligned_apk),
            "-I", str(android_jar),
            "--manifest", str(manifest_path),
            "--java", str(gen_dir),
            "--auto-add-overlay",
            str(flat_zip),
        ],
        env=env,
        check=True,
    )

    # 3. Compile Java
    java_files = [str(p) for p in (APP_DIR / "src").rglob("*.java")] + [str(p) for p in gen_dir.rglob("*.java")]
    subprocess.run(
        [
            str(javac),
            "-source", "8",
            "-target", "8",
            "-Xlint:-options",
            "-encoding", "UTF-8",
            "-bootclasspath", str(android_jar),
            "-d", str(obj_dir),
            *java_files,
        ],
        env=env,
        check=True,
    )

    # 4. Dex
    class_files = [str(p) for p in obj_dir.rglob("*.class")]
    subprocess.run([str(d8), "--min-api", "26", "--lib", str(android_jar), "--output", str(dex_dir), *class_files], env=env, check=True)

    # 5. Package classes.dex
    with zipfile.ZipFile(unaligned_apk, "a", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.write(dex_dir / "classes.dex", "classes.dex")

    # 6. Align
    aligned_apk = BUILD_DIR / "aligned.apk"
    subprocess.run([str(zipalign), "-f", "-p", "4", str(unaligned_apk), str(aligned_apk)], env=env, check=True)

    # 7. Sign with persistent keystore
    if not KEYSTORE.exists():
        subprocess.run(
            [
                str(keytool), "-genkey", "-v",
                "-keystore", str(KEYSTORE),
                "-storepass", "vantage2026",
                "-alias", "vantage",
                "-keypass", "vantage2026",
                "-keyalg", "RSA", "-keysize", "2048", "-validity", "10000",
                "-dname", "CN=Vantage English,O=Vantage Academy,C=SV",
            ],
            env=env,
            check=True,
        )

    subprocess.run(
        [
            str(apksigner), "sign",
            "--ks", str(KEYSTORE),
            "--ks-pass", "pass:vantage2026",
            "--ks-key-alias", "vantage",
            "--key-pass", "pass:vantage2026",
            "--out", str(OUT_APK),
            str(aligned_apk),
        ],
        env=env,
        check=True,
    )

    # 8. Verify & write metadata files
    subprocess.run([str(apksigner), "verify", "--verbose", str(OUT_APK)], env=env, check=True)
    built_at = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    apk_size = OUT_APK.stat().st_size

    meta = {
        "ok": True,
        "app_name": "Vantage English",
        "package": "com.vantage.english",
        "version_code": version_code,
        "version_name": version_name,
        "built_at": built_at,
        "apk_size": apk_size,
        "apk_url": "https://mariovalla.github.io/vantage-english/VantageEnglish.apk",
    }
    (PROJECT_ROOT / "apk_meta.json").write_text(json.dumps(meta, indent=2) + "\n", encoding="utf-8")

    web_ver = {
        "version": version_name,
        "cache": "vantage-english-academy-v4.0.0",
        "built_at": built_at,
        "apk_version_code": version_code,
    }
    (PROJECT_ROOT / "version.json").write_text(json.dumps(web_ver, indent=2) + "\n", encoding="utf-8")
    print(f"\n[SUCCESS] APK compilado y firmado: {OUT_APK} ({apk_size} bytes, v{version_name} / {version_code})")


if __name__ == "__main__":
    build_apk()
