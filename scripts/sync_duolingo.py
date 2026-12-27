"""
sync_duolingo.py — Sincroniza el progreso real de Duolingo (Mario y Liz)
y genera duolingo-sync.json con el Estándar Duolingo para Viajes y Conversación General.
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
    track = "Viajes y Conversación General"
    if english_xp >= 70000:
        score = min(130, round(95 + (english_xp - 70000) / 2500))
        return {
            "duolingoScore": score,
            "generalStageLabel": "Avanzado",
            "learningTrack": track,
            "inferredCefr": "B2",
            "cefrLabel": f"Nivel {score} · Avanzado",
            "recommendedStartUnit": "u7",
            "convalidatedUnits": ["u1", "u2", "u3", "u4", "u5", "u6"],
            "masteredTopicsEs": [
                "Vocabulario cotidiano, de viajes y conversación base consolidado",
                "Estructuras de presente, pasado y frases frecuentes",
            ],
            "focusGapsEs": [
                "Fluidez espontánea en viajes, cultura y debates naturales",
                "Oído rápido / Connected Speech en conversaciones reales",
                "Expresiones idiomáticas y humor nativo sin traducir",
            ],
            "coachSummaryEs": f"Estándar Duolingo Nivel {score} (Avanzado) · {english_xp:,} XP · {streak} días de racha.",
        }
    if english_xp >= 40000:
        score = min(94, round(75 + (english_xp - 40000) / 1500))
        return {
            "duolingoScore": score,
            "generalStageLabel": "Intermedio Fluido",
            "learningTrack": track,
            "inferredCefr": "B1",
            "cefrLabel": f"Nivel {score} · Intermedio Fluido",
            "recommendedStartUnit": "u4",
            "convalidatedUnits": ["u1", "u2", "u3"],
            "masteredTopicsEs": [
                "Vocabulario cotidiano, rutina, compras y viajes básicos",
                "Lectura y armado de oraciones comunes en presente y pasado",
            ],
            "focusGapsEs": [
                "Conversación fluida en viajes (aeropuerto, hotel, restaurante, imprevistos)",
                "Hablar sin traducir del español y evitar calcos comunes",
                "Oído rápido / Connected Speech (gonna, wanna, didja, lemme)",
                "Phrasal verbs de calle y vida diaria",
            ],
            "coachSummaryEs": f"Estándar Duolingo Nivel {score} (Intermedio Fluido) · {english_xp:,} XP · {streak} días de racha.",
        }
    if english_xp >= 25000:
        score = min(74, round(60 + (english_xp - 25000) / 1000))
        return {
            "duolingoScore": score,
            "generalStageLabel": "Conversación Intermedia",
            "learningTrack": track,
            "inferredCefr": "B1",
            "cefrLabel": f"Nivel {score} · Conversación Intermedia",
            "recommendedStartUnit": "u3",
            "convalidatedUnits": ["u1", "u2"],
            "masteredTopicsEs": [
                "Vocabulario esencial de saludos, rutina y frases simples",
                "Comprensión escrita básica en presente y pasado",
            ],
            "focusGapsEs": [
                "Conversación práctica de viajes (aeropuertos, hoteles, restaurantes)",
                "Preposiciones y frases fijas sin traducir del español",
                "Present Perfect con for/since y hablar de experiencias",
                "Oído natural y pronunciación fluida con voz",
            ],
            "coachSummaryEs": f"Estándar Duolingo Nivel {score} (Conversación Intermedia) · {english_xp:,} XP · {streak} días de racha.",
        }
    if english_xp >= 15000:
        score = min(59, round(45 + (english_xp - 15000) / 670))
        return {
            "duolingoScore": score,
            "generalStageLabel": "Conversación Inicial",
            "learningTrack": track,
            "inferredCefr": "A2",
            "cefrLabel": f"Nivel {score} · Conversación Inicial",
            "recommendedStartUnit": "u3",
            "convalidatedUnits": ["u1"],
            "masteredTopicsEs": [
                "Saludos, vocabulario básico y frases cotidianas cortas",
            ],
            "focusGapsEs": [
                "Frases prácticas de viajes, comida y conversación diaria",
                "Ganar soltura hablando en voz alta sin traducir palabra por palabra",
            ],
            "coachSummaryEs": f"Estándar Duolingo Nivel {score} (Conversación Inicial) · {english_xp:,} XP · {streak} días de racha.",
        }
    if english_xp >= 5000:
        score = min(44, round(25 + (english_xp - 5000) / 500))
        return {
            "duolingoScore": score,
            "generalStageLabel": "Base Cotidiana",
            "learningTrack": track,
            "inferredCefr": "A2",
            "cefrLabel": f"Nivel {score} · Base Cotidiana",
            "recommendedStartUnit": "u2",
            "convalidatedUnits": ["u1"],
            "masteredTopicsEs": [
                "Vocabulario inicial y saludos básicos",
            ],
            "focusGapsEs": [
                "Preguntas prácticas para viajar y charlar en el día a día",
                "Comprensión auditiva lenta y natural en español + inglés",
            ],
            "coachSummaryEs": f"Estándar Duolingo Nivel {score} (Base Cotidiana) · {english_xp:,} XP · {streak} días de racha.",
        }
    score = max(10, min(24, round(10 + english_xp / 350)))
    return {
        "duolingoScore": score,
        "generalStageLabel": "Inicial",
        "learningTrack": track,
        "inferredCefr": "A1",
        "cefrLabel": f"Nivel {score} · Inicial",
        "recommendedStartUnit": "u1",
        "convalidatedUnits": [],
        "masteredTopicsEs": [
            "Primer contacto con vocabulario cotidiano en inglés",
        ],
        "focusGapsEs": [
            "Frases esenciales para viajes y conversaciones cotidianas",
            "Oído y pronunciación guiada en español + inglés desde el inicio",
        ],
        "coachSummaryEs": f"Estándar Duolingo Nivel {score} (Inicial) · {english_xp:,} XP · {streak} días de racha.",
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
