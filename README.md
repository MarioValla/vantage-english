# Vantage English — Academia Ejecutiva 6 Meses (Cambridge CELTA + Gemini Voice + TikTok Lab)

Plataforma web **PWA instalable** diseñada para **hablar y entender inglés real en 6 meses (24 semanas)**, alojada 24/7 gratis en **GitHub Pages** con recordatorios automáticos diarios estilo Duolingo vía **GitHub Actions + ntfy**.

## Novedades Versión Empresarial v3.0
- **Repaso 2-5-10-17 100% interactivo:** Se corrigió la pantalla bloqueada en móvil. Ahora cada tarjeta de repaso tiene 3 modos activos: **🧩 Armar tocando palabras**, **🎙️ Hablar con micrófono** y **⌨️ Escribir** (con normalizador inteligente de contracciones y audio nativo inmediato).
- **60 Ejercicios Interactivos Variados (5 por unidad en U1–U12):**
  1. `spot_error`: Toca la palabra con error hispano y elige la corrección nativa.
  2. `word_order`: Constructor de frases táctil + validación por voz.
  3. `listen_decode`: Audio a velocidad real sin texto hasta responder (revela *Connected Speech*).
  4. `mcq`: Selección contextual enfocada en inglés real.
  5. `shadow_speak`: Shadowing evaluado palabra por palabra con micrófono.
- **Aula Teórica Interactiva Cambridge CELTA con Docente Gemini (Voz Bilingüe):**
  - 12 unidades y 24 subniveles (`.1` / `.2`) con **4 pizarras interactivas**: Contexto & Significado (`CCQs`), Estructura & Contraste L1 + `Lexical Chunks`, Pronunciación Real (`Connected Speech` + mic drill), y **Pregúntale al Docente Gemini en Vivo** (voz o texto).
  - Funciona de inmediato con voz nativa del navegador y se potencia con **Gemini 2.5 Flash / TTS HD** pegando tu propia clave opcional en `localStorage` (nunca se sube al repositorio público).
- **Cuaderno Automático de Resúmenes por Sesión (`📓 Mis Resúmenes`):** Guarda automáticamente el resumen ejecutivo de cada Clase Cambridge, Práctica Interactiva, Sesión En Vivo y bloque de TikTok Lab, descargable en Markdown (`.md`).
- **Plan Maestro 6 Meses (24 Semanas):** Hoja de ruta visual con progreso por mes, metas orales y botón **Examen Oral del Mes**.
- **📱 TikTok & Oído Real Lab:** 16 micro-reels interactivos con la **Regla de las 3 Reproducciones** (*Oído a ciegas → Decodificador de Connected Speech → Dueto con micrófono*) + directorio curado de 6 creadores reales de TikTok.
- **Login vinculado de 1 sola vez** (`liz` / `mario` + registro), **Vista Familiar (solo lectura)**, **Analítica 14/28 días** y **Recordatorios 24/7** (`ntfy` + alarma `.ics`).

## Cómo actualizar desde tu PC
```powershell
git add .
git commit -m "Actualización Vantage English"
git push
```
GitHub Pages despliega automáticamente en ~20 segundos.
