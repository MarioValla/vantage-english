"""
sync_duolingo.py — Sincroniza el progreso real de Duolingo (Mario y Liz)
y genera duolingo-sync.json con inferencia pedagógica MCER (Español + Inglés).
"""
from __future__ import annotations

import datetime
import json
import pathlib
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_FILE = ROOT / "duolingo-sync.json"

PROFILES = {
    "mario": "MarioValladaresx",
    "liz": "lizGuevara26",
}


def infer_pedagogy(english_xp: int, streak: int, motivation: str) -> dict:
    if english_xp >= 40000:
        return {
            "inferredCefr": "B1",
            "cefrLabel": "B1 Ejecutivo (Base A1–A2 dominada)",
            "recommendedStartUnit": "u4",
            "convalidatedUnits": ["u1", "u2"],
            "masteredTopicsEs": [
                "Vocabulario base A1–A2 de rutina, familia, compras y viajes",
                "Lectura y traducción escrita de oraciones simples en presente y pasado",
                "Disciplina diaria demostrada (racha activa de alto impacto)",
            ],
            "focusGapsEs": [
                "Producción oral espontánea sin traducir del español (U4 Present Perfect, U5 Modales ejecutivos)",
                "Phrasal verbs reales de oficina y vida diaria (U6: figure out, follow up, put off)",
                "Oído rápido / Connected Speech (TikTok Lab: gonna, didja, would've, lemme)",
                "Eliminar calcos L1 frecuentes (depend on, I agree, for vs since)",
            ],
            "coachSummaryEs": (
                f"En Duolingo ya superaste {english_xp:,} XP de inglés con {streak} días de racha"
                + (" (meta: trabajo)." if motivation == "work" else ".")
                + " NO repetiremos vocabulario básico A1: enfocaremos tus sesiones en HABLAR fluido, entender inglés rápido real y sonar profesional en español + inglés."
            ),
        }
    if english_xp >= 20000:
        return {
            "inferredCefr": "B1",
            "cefrLabel": "A2+ → B1 Inicial (Base A1 dominada)",
            "recommendedStartUnit": "u3",
            "convalidatedUnits": ["u1"],
            "masteredTopicsEs": [
                "Vocabulario esencial A1 y estructuras afirmativas básicas",
                "Comprensión escrita de frases cotidianas y saludos",
                "Constancia diaria comprobada en Duolingo",
            ],
            "focusGapsEs": [
                "Preposiciones y colocaciones fijas sin calcos (U3: depend on, good at)",
                "Present Perfect con for/since vs Past Simple (U4)",
                "Pronunciación natural y enlaces rápidos (TikTok Lab + Shadowing)",
                "Soltura al responder preguntas abiertas con voz (Alex y Claire)",
            ],
            "coachSummaryEs": (
                f"En Duolingo ya lograste {english_xp:,} XP de inglés con {streak} días de racha. "
                "Saltamos lo básico de A1 y reforzamos desde U3 para convertir tu conocimiento escrito en inglés hablado real (bilingüe español + inglés)."
            ),
        }
    return {
        "inferredCefr": "A2",
        "cefrLabel": "A1–A2 (En construcción)",
        "recommendedStartUnit": "u1",
        "convalidatedUnits": [],
        "masteredTopicsEs": [
            "Primer contacto con vocabulario cotidiano en inglés",
        ],
        "focusGapsEs": [
            "Estructuras base Cambridge (Do/Does, Did, sujeto obligatorio)",
            "Oído real y pronunciación guiada en español + inglés desde el Día 1",
        ],
        "coachSummaryEs": (
            f"Llevas {english_xp:,} XP en inglés y {streak} días de racha. Arrancamos con base sólida Cambridge desde U1 con apoyo claro en español."
        ),
    }


def fetch_duolingo_user(username: str) -> dict:
    url = f"https://www.duolingo.com/2017-06-30/users?username={urllib.request.quote(username)}"
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            "Accept": "application/json",
        },
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
    users = payload.get("users") or []
    if not users:
        raise ValueError(f"No Duolingo user found for {username}")
    u = users[0]
    courses = u.get("courses") or []
    en_course = next(
        (c for c in courses if c.get("learningLanguage") == "en" and c.get("fromLanguage") == "es"),
        None,
    ) or next((c for c in courses if c.get("learningLanguage") == "en"), None)
    english_xp = int(en_course.get("xp", 0)) if en_course else 0
    streak = int(u.get("streak", 0) or 0)
    motivation = str(u.get("motivation") or "general")
    streak_data = (u.get("streakData") or {}).get("currentStreak") or {}

    pedagogy = infer_pedagogy(english_xp, streak, motivation)
    return {
        "id": u.get("id"),
        "username": u.get("username") or username,
        "name": u.get("name") or username,
        "streak": streak,
        "streakStartDate": streak_data.get("startDate"),
        "streakEndDate": streak_data.get("endDate"),
        "totalXp": int(u.get("totalXp", 0) or 0),
        "englishXp": english_xp,
        "learningLanguage": u.get("learningLanguage"),
        "fromLanguage": u.get("fromLanguage"),
        "currentCourseId": u.get("currentCourseId"),
        "motivation": motivation,
        "hasPlus": bool(u.get("hasPlus")),
        "courses": [
            {
                "id": c.get("id"),
                "title": c.get("title"),
                "learningLanguage": c.get("learningLanguage"),
                "fromLanguage": c.get("fromLanguage"),
                "xp": int(c.get("xp", 0) or 0),
            }
            for c in courses
        ],
        **pedagogy,
    }


def main() -> None:
    now_iso = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    existing = {}
    if OUT_FILE.exists():
        try:
            existing = json.loads(OUT_FILE.read_text(encoding="utf-8"))
        except Exception:
            existing = {}

    users_out = dict(existing.get("users") or {})
    for local_key, duo_user in PROFILES.items():
        try:
            info = fetch_duolingo_user(duo_user)
            info["syncedAt"] = now_iso
            users_out[local_key] = info
            print(f"[OK] {local_key} (@{info['username']}): {info['englishXp']} EN XP | {info['streak']}d streak | {info['inferredCefr']}")
        except Exception as exc:
            print(f"[WARN] Could not refresh {local_key} (@{duo_user}): {exc}")

    out_data = {
        "updatedAt": now_iso,
        "source": "Duolingo Public API (2017-06-30)",
        "users": users_out,
    }
    OUT_FILE.write_text(json.dumps(out_data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {OUT_FILE}")


if __name__ == "__main__":
    main()
