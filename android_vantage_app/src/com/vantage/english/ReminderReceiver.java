package com.vantage.english;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import java.util.Calendar;

public class ReminderReceiver extends BroadcastReceiver {
    public static final String CHANNEL_ID = "vantage_daily_channel";
    public static final String ACTION_REMINDER = "com.vantage.english.DAILY_REMINDER";

    @Override
    public void onReceive(Context context, Intent intent) {
        if (context == null || intent == null) return;
        String action = intent.getAction();
        SharedPreferences prefs = context.getSharedPreferences("vantage_prefs", Context.MODE_PRIVATE);

        if (Intent.ACTION_BOOT_COMPLETED.equals(action) || Intent.ACTION_MY_PACKAGE_REPLACED.equals(action)) {
            int h1 = prefs.getInt("rem_h1", 8);
            int m1 = prefs.getInt("rem_m1", 0);
            int h2 = prefs.getInt("rem_h2", 19);
            int m2 = prefs.getInt("rem_m2", 30);
            String msg = prefs.getString("rem_msg", "Tu racha de inglés te espera hoy. ¡5 minutos bastan!");
            scheduleDailyAlarms(context, h1, m1, h2, m2, msg);
            return;
        }

        String title = intent.getStringExtra("title");
        String body = intent.getStringExtra("body");
        int notifId = intent.getIntExtra("notif_id", 2001);
        if (title == null || title.trim().isEmpty()) title = "🦉🔥 Vantage English — Protege tu racha";
        if (body == null || body.trim().isEmpty()) body = prefs.getString("rem_msg", "Dedica 5 minutos a hablar inglés hoy.");

        ensureChannel(context);

        Intent openIntent = new Intent(context, MainActivity.class);
        openIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= 23) piFlags |= PendingIntent.FLAG_IMMUTABLE;
        PendingIntent contentIntent = PendingIntent.getActivity(context, notifId, openIntent, piFlags);

        Notification.Builder builder = (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O)
                ? new Notification.Builder(context, CHANNEL_ID)
                : new Notification.Builder(context);

        builder.setSmallIcon(context.getApplicationInfo().icon)
                .setContentTitle(title)
                .setContentText(body)
                .setStyle(new Notification.BigTextStyle().bigText(body))
                .setAutoCancel(true)
                .setContentIntent(contentIntent);

        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            builder.setPriority(Notification.PRIORITY_HIGH);
            builder.setDefaults(Notification.DEFAULT_ALL);
        }

        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) {
            nm.notify(notifId, builder.build());
        }

        // Re-schedule next day precisely
        int h = intent.getIntExtra("hour", -1);
        int min = intent.getIntExtra("minute", -1);
        if (h >= 0 && min >= 0) {
            scheduleSingleAlarm(context, notifId, h, min, title, body, true);
        }
    }

    public static void ensureChannel(Context context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;
            NotificationChannel ch = new NotificationChannel(
                    CHANNEL_ID,
                    "Recordatorios Diarios Vantage English",
                    NotificationManager.IMPORTANCE_HIGH
            );
            ch.setDescription("Alertas diarias estilo Duolingo para proteger tu racha de inglés.");
            ch.enableVibration(true);
            nm.createNotificationChannel(ch);
        }
    }

    public static void scheduleDailyAlarms(Context context, int h1, int m1, int h2, int m2, String msg) {
        scheduleSingleAlarm(context, 2001, h1, m1, "☀️🦉 Vantage English — Sesión Diaria", msg, false);
        scheduleSingleAlarm(context, 2002, h2, m2, "🦉🔥 Vantage English — Protege tu racha", msg, false);
    }

    private static void scheduleSingleAlarm(Context context, int reqCode, int hour, int minute, String title, String body, boolean forceTomorrow) {
        AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;

        Intent i = new Intent(context, ReminderReceiver.class);
        i.setAction(ACTION_REMINDER);
        i.putExtra("notif_id", reqCode);
        i.putExtra("title", title);
        i.putExtra("body", body);
        i.putExtra("hour", hour);
        i.putExtra("minute", minute);

        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= 23) flags |= PendingIntent.FLAG_IMMUTABLE;
        PendingIntent pi = PendingIntent.getBroadcast(context, reqCode, i, flags);

        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.HOUR_OF_DAY, hour);
        cal.set(Calendar.MINUTE, minute);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        if (forceTomorrow || cal.getTimeInMillis() <= System.currentTimeMillis() + 5000L) {
            cal.add(Calendar.DAY_OF_YEAR, 1);
        }

        try {
            if (Build.VERSION.SDK_INT >= 23) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, cal.getTimeInMillis(), pi);
            } else {
                am.set(AlarmManager.RTC_WAKEUP, cal.getTimeInMillis(), pi);
            }
        } catch (Throwable ignored) {}
    }
}
