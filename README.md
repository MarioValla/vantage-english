# Vantage English — Plataforma PWA + Recordatorios Diarios 24/7

Plataforma interactiva de inglés estilo Duolingo pensada para **Mario y Liz**, alojada 24/7 gratis en **GitHub Pages** (sin depender de tu PC encendida) y con motor automático de recordatorios diarios vía **GitHub Actions**.

## Qué incluye
- **Ruta Diaria gamificada:** rachas (🔥), XP, niveles, misiones diarias, ejercicios de selección, constructor de frases estilo Duolingo y comprensión auditiva con voz en inglés.
- **Flashcards SRS (Repetición Espaciada):** tarjetas interactivas con audio + posibilidad de agregar tus propias frases.
- **Shadowing & Voz:** práctica con velocidad regulable (0.75x / 1.0x / 1.15x) y evaluación por micrófono en vivo.
- **App Instalable (PWA):** instálala desde Chrome (Android) o Safari (iPhone) en tu pantalla de inicio.
- **Recordatorios estilo Duolingo 24/7 (sin tu PC):**
  1. **Push directo al celular vía GitHub Actions + `ntfy` (gratis):** el workflow `.github/workflows/daily-reminders.yml` se ejecuta automáticamente todos los días a las **8:00 AM** y **7:30 PM (hora El Salvador)** y envía recordatorios con reto diario y enlace directo a tu app.
  2. **Alarma recurrente `.ics`:** descarga desde la pestaña **🔔 Recordatorios 24/7** e impórtala en el calendario de tu celular.
  3. **Notificaciones locales PWA** y soporte opcional para **Telegram Bot**.

## Cómo activar los recordatorios 24/7 en tu celular (1 minuto)
1. Instala la app gratuita **ntfy** en Android (Play Store) o iPhone (App Store).
2. Abre la app web de **Vantage English → 🔔 Recordatorios 24/7**, copia tu canal privado (o elige uno como `vantage-english-mario-2026`) y suscríbete a ese canal en la app **ntfy**.
3. Pulsa **🚀 Enviar Push de Prueba ahora** para verificar que suena al instante en tu teléfono.
4. En tu repositorio de GitHub ve a **Settings → Secrets and variables → Actions → New repository secret**:
   - `NTFY_TOPIC` = tu canal privado de Mario (o compartido)
   - `NTFY_TOPIC_LIZ` = (opcional) canal separado para Liz
   - *(Opcional)* `TELEGRAM_BOT_TOKEN` y `TELEGRAM_CHAT_ID` si también quieres alertas en Telegram.
5. Para probarlo al instante desde GitHub: pestaña **Actions → Vantage English — Recordatorios Diarios → Run workflow**.

## Cómo editar desde tu PC y actualizar online
Cada vez que hagas cambios en `C:\English project`:
```powershell
git add .
git commit -m "Actualización Vantage English"
git push
```
GitHub Pages publicará los cambios automáticamente en ~30–60 segundos.
