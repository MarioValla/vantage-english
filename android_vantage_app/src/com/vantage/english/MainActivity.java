package com.vantage.english;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.PowerManager;
import android.provider.Settings;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

public class MainActivity extends Activity {
    private static final String BASE_URL = "https://mariovalla.github.io/vantage-english/";
    private static final String META_URL = "https://mariovalla.github.io/vantage-english/apk_meta.json";
    private static final String APK_URL = "https://mariovalla.github.io/vantage-english/VantageEnglish.apk";
    private static final String APK_FILENAME = "VantageEnglish.apk";

    private static final int REQ_PERMS = 501;
    private static final int REQ_FILE_CHOOSER = 502;
    private static final int REQ_SPEECH_DIALOG = 503;

    private WebView webView;
    private Button btnPerms;
    private SharedPreferences prefs;
    private ValueCallback<Uri[]> filePathCallback;

    private SpeechRecognizer speechRecognizer;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private boolean updateCheckRunning = false;
    private String lastSpeechLang = "en-US";

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        prefs = getSharedPreferences("vantage_prefs", MODE_PRIVATE);
        ReminderReceiver.ensureChannel(this);

        // Initialize native TextToSpeech (0ms bilingual playback)
        try {
            tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
                @Override
                public void onInit(int status) {
                    ttsReady = (status == TextToSpeech.SUCCESS);
                }
            });
        } catch (Throwable ignored) {}

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(Color.parseColor("#0F172A"));

        // Compact native top bar
        LinearLayout topBar = new LinearLayout(this);
        topBar.setOrientation(LinearLayout.HORIZONTAL);
        topBar.setGravity(Gravity.CENTER_VERTICAL);
        topBar.setBackgroundColor(Color.parseColor("#0F172A"));
        topBar.setPadding(dp(10), dp(6), dp(10), dp(6));

        TextView titleTv = new TextView(this);
        titleTv.setText("🎓 Vantage English");
        titleTv.setTextColor(Color.WHITE);
        titleTv.setTextSize(13f);
        titleTv.setTypeface(Typeface.DEFAULT_BOLD);
        topBar.addView(titleTv, new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.WRAP_CONTENT,
                ViewGroup.LayoutParams.WRAP_CONTENT
        ));

        View spacer = new View(this);
        topBar.addView(spacer, new LinearLayout.LayoutParams(0, dp(1), 1f));

        btnPerms = makePillButton("🔐 Permisos", "#065F46", "#D1FAE5");
        btnPerms.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                showPermissionsDialog();
            }
        });
        LinearLayout.LayoutParams lpBtn = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.WRAP_CONTENT,
                dp(30)
        );
        lpBtn.setMargins(dp(6), 0, 0, 0);
        topBar.addView(btnPerms, lpBtn);

        Button btnReload = makePillButton("🔄 Actualizar", "#1E293B", "#E2E8F0");
        btnReload.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                if (webView != null) {
                    webView.clearCache(true);
                    webView.reload();
                }
                checkAndInstallApkUpdate(true);
            }
        });
        topBar.addView(btnReload, new LinearLayout.LayoutParams(lpBtn));

        root.addView(topBar, new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.WRAP_CONTENT
        ));

        // WebView configured for fast PWA + full audio/mic/media permissions
        webView = new WebView(this);
        WebSettings ws = webView.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setAllowFileAccess(true);
        ws.setAllowContentAccess(true);
        ws.setMediaPlaybackRequiresUserGesture(false);
        ws.setCacheMode(WebSettings.LOAD_DEFAULT);
        ws.setJavaScriptCanOpenWindowsAutomatically(true);
        ws.setSupportMultipleWindows(false);

        CookieManager.getInstance().setAcceptCookie(true);
        if (Build.VERSION.SDK_INT >= 21) {
            CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true);
        }

        webView.addJavascriptInterface(new VantageNativeBridge(), "VantageNative");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (request != null && request.getUrl() != null) {
                    return handleExternalUrl(request.getUrl().toString());
                }
                return false;
            }

            @SuppressWarnings("deprecation")
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return handleExternalUrl(url);
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        try {
                            request.grant(request.getResources());
                        } catch (Throwable ignored) {}
                    }
                });
            }

            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (filePathCallback != null) filePathCallback.onReceiveValue(null);
                filePathCallback = callback;
                try {
                    Intent intent = params != null ? params.createIntent() : new Intent(Intent.ACTION_GET_CONTENT);
                    startActivityForResult(intent, REQ_FILE_CHOOSER);
                    return true;
                } catch (Throwable e) {
                    filePathCallback = null;
                    return false;
                }
            }
        });

        root.addView(webView, new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                0,
                1f
        ));
        setContentView(root);

        refreshPermBadge();
        requestMissingRuntimePerms();
        String startUrl = BASE_URL;
        if (getIntent() != null && getIntent().getData() != null) {
            String d = getIntent().getData().toString();
            if (d.startsWith(BASE_URL)) startUrl = d;
        }
        webView.loadUrl(startUrl);
        checkAndInstallApkUpdate(false);
    }

    private int dp(int v) {
        return Math.round(v * getResources().getDisplayMetrics().density);
    }

    private Button makePillButton(String text, String bgHex, String fgHex) {
        Button b = new Button(this);
        b.setText(text);
        b.setAllCaps(false);
        b.setSingleLine(true);
        b.setTextSize(11f);
        b.setMinWidth(0);
        b.setMinimumWidth(0);
        b.setMinHeight(0);
        b.setMinimumHeight(0);
        b.setPadding(dp(10), dp(2), dp(10), dp(2));
        b.setGravity(Gravity.CENTER);
        GradientDrawable gd = new GradientDrawable();
        gd.setColor(Color.parseColor(bgHex));
        gd.setCornerRadius(dp(9));
        gd.setStroke(dp(1), Color.parseColor("#334155"));
        b.setBackground(gd);
        b.setTextColor(Color.parseColor(fgHex));
        return b;
    }

    private boolean handleExternalUrl(String url) {
        if (url == null || url.trim().isEmpty()) return false;
        String low = url.toLowerCase(Locale.ROOT);
        if (low.startsWith(BASE_URL.toLowerCase(Locale.ROOT))) return false;
        boolean external = low.contains("tiktok.com")
                || low.startsWith("whatsapp:")
                || low.startsWith("https://wa.me/")
                || low.startsWith("mailto:")
                || low.startsWith("tel:")
                || low.startsWith("intent:")
                || low.contains("ntfy.sh")
                || low.contains("calendar.google.com")
                || low.contains("duolingo.com")
                || low.endsWith(".apk");
        if (!external) return false;
        try {
            Intent i = low.startsWith("intent:")
                    ? Intent.parseUri(url, Intent.URI_INTENT_SCHEME)
                    : new Intent(Intent.ACTION_VIEW, Uri.parse(url));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
            return true;
        } catch (Throwable e) {
            Toast.makeText(this, "No se encontró app para abrir este enlace", Toast.LENGTH_SHORT).show();
            return true;
        }
    }

    private boolean hasAllRuntimePerms() {
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) return false;
        if (checkSelfPermission(Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) return false;
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return false;
        return true;
    }

    private boolean isBatteryExempt() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) return true;
        try {
            PowerManager pm = (PowerManager) getSystemService(POWER_SERVICE);
            return pm != null && pm.isIgnoringBatteryOptimizations(getPackageName());
        } catch (Throwable ignored) {
            return false;
        }
    }

    private boolean canInstallUpdates() {
        if (Build.VERSION.SDK_INT < 26) return true;
        try {
            return getPackageManager().canRequestPackageInstalls();
        } catch (Throwable ignored) {
            return false;
        }
    }

    private void refreshPermBadge() {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (btnPerms == null) return;
                boolean ok = hasAllRuntimePerms() && isBatteryExempt() && canInstallUpdates();
                btnPerms.setText(ok ? "🔐 OK" : "🔐 Permisos");
                GradientDrawable gd = new GradientDrawable();
                gd.setColor(Color.parseColor(ok ? "#065F46" : "#92400E"));
                gd.setCornerRadius(dp(9));
                gd.setStroke(dp(1), Color.parseColor("#334155"));
                btnPerms.setBackground(gd);
                btnPerms.setTextColor(Color.parseColor(ok ? "#D1FAE5" : "#FEF3C7"));
            }
        });
    }

    private void requestMissingRuntimePerms() {
        List<String> needed = new ArrayList<>();
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            needed.add(Manifest.permission.RECORD_AUDIO);
        }
        if (checkSelfPermission(Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) {
            needed.add(Manifest.permission.CAMERA);
        }
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            needed.add(Manifest.permission.POST_NOTIFICATIONS);
        }
        if (!needed.isEmpty()) {
            requestPermissions(needed.toArray(new String[0]), REQ_PERMS);
        }
        refreshPermBadge();
    }

    private void showPermissionsDialog() {
        String[] items = new String[]{
                (hasAllRuntimePerms() ? "✅ " : "⚠️ ") + "1. Micrófono, Notificaciones y Cámara",
                (isBatteryExempt() ? "✅ " : "⚠️ ") + "2. Batería sin restricciones (recordatorios diarios)",
                (canInstallUpdates() ? "✅ " : "⚠️ ") + "3. Instalar auto-actualizaciones (OTA)",
                "⚙️ 4. Abrir ajustes del sistema de la app"
        };
        new AlertDialog.Builder(this)
                .setTitle("🔐 Permisos de Vantage English")
                .setItems(items, new DialogInterface.OnClickListener() {
                    @Override
                    public void onClick(DialogInterface dialog, int which) {
                        if (which == 0) {
                            requestMissingRuntimePerms();
                        } else if (which == 1) {
                            openBatterySettings();
                        } else if (which == 2) {
                            openInstallUnknownSettings();
                        } else {
                            openAppDetails();
                        }
                    }
                })
                .setPositiveButton("Conceder faltantes", new DialogInterface.OnClickListener() {
                    @Override
                    public void onClick(DialogInterface dialog, int which) {
                        if (!hasAllRuntimePerms()) requestMissingRuntimePerms();
                        else if (!isBatteryExempt()) openBatterySettings();
                        else if (!canInstallUpdates()) openInstallUnknownSettings();
                        else Toast.makeText(MainActivity.this, "✅ Todos los permisos están activos", Toast.LENGTH_SHORT).show();
                    }
                })
                .setNegativeButton("Cerrar", null)
                .show();
    }

    private void openBatterySettings() {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                Intent i = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + getPackageName()));
                startActivity(i);
            }
        } catch (Throwable e) {
            openAppDetails();
        }
    }

    private void openInstallUnknownSettings() {
        try {
            if (Build.VERSION.SDK_INT >= 26) {
                Intent i = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName()));
                startActivity(i);
            }
        } catch (Throwable e) {
            openAppDetails();
        }
    }

    private void openAppDetails() {
        try {
            Intent i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getPackageName()));
            startActivity(i);
        } catch (Throwable ignored) {}
    }

    private long getCurrentVersionCode() {
        try {
            PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            if (Build.VERSION.SDK_INT >= 28) return pi.getLongVersionCode();
            return pi.versionCode;
        } catch (Throwable e) {
            return 0L;
        }
    }

    private String getCurrentVersionName() {
        try {
            PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            return pi.versionName == null ? "4.0.0" : pi.versionName;
        } catch (Throwable e) {
            return "4.0.0";
        }
    }

    private void emitSpeechEvent(JSONObject obj) {
        final String raw = obj.toString();
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (webView != null) {
                    webView.evaluateJavascript("if (window.__onVantageNativeSpeech) { window.__onVantageNativeSpeech(" + raw + "); }", null);
                }
            }
        });
    }

    private void startSpeechInternal(final String lang) {
        lastSpeechLang = (lang == null || lang.trim().isEmpty()) ? "en-US" : lang.trim();
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            requestMissingRuntimePerms();
            try {
                JSONObject err = new JSONObject();
                err.put("type", "error");
                err.put("message", "PERMISSION_REQUIRED");
                emitSpeechEvent(err);
            } catch (Throwable ignored) {}
            return;
        }

        if (SpeechRecognizer.isRecognitionAvailable(this)) {
            try {
                stopSpeechInternal();
                speechRecognizer = SpeechRecognizer.createSpeechRecognizer(this);
                speechRecognizer.setRecognitionListener(new RecognitionListener() {
                    @Override public void onReadyForSpeech(Bundle params) {
                        try {
                            JSONObject o = new JSONObject();
                            o.put("type", "listening");
                            emitSpeechEvent(o);
                        } catch (Throwable ignored) {}
                    }
                    @Override public void onBeginningOfSpeech() {}
                    @Override public void onRmsChanged(float rmsdB) {}
                    @Override public void onBufferReceived(byte[] buffer) {}
                    @Override public void onEndOfSpeech() {}
                    @Override public void onError(int error) {
                        // Fall back seamlessly to system speech dialog on engine/network hiccup
                        if (error == SpeechRecognizer.ERROR_CLIENT || error == SpeechRecognizer.ERROR_RECOGNIZER_BUSY) {
                            launchSpeechDialogFallback(lastSpeechLang);
                            return;
                        }
                        try {
                            JSONObject o = new JSONObject();
                            o.put("type", "error");
                            o.put("code", error);
                            emitSpeechEvent(o);
                        } catch (Throwable ignored) {}
                    }
                    @Override public void onResults(Bundle results) {
                        ArrayList<String> list = results == null ? null : results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                        String text = (list != null && !list.isEmpty()) ? list.get(0) : "";
                        try {
                            JSONObject o = new JSONObject();
                            o.put("type", "final");
                            o.put("text", text);
                            emitSpeechEvent(o);
                        } catch (Throwable ignored) {}
                    }
                    @Override public void onPartialResults(Bundle partialResults) {
                        ArrayList<String> list = partialResults == null ? null : partialResults.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                        String text = (list != null && !list.isEmpty()) ? list.get(0) : "";
                        try {
                            JSONObject o = new JSONObject();
                            o.put("type", "partial");
                            o.put("text", text);
                            emitSpeechEvent(o);
                        } catch (Throwable ignored) {}
                    }
                    @Override public void onEvent(int eventType, Bundle params) {}
                });

                Intent recIntent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                recIntent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                recIntent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lastSpeechLang);
                recIntent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
                recIntent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
                speechRecognizer.startListening(recIntent);
                return;
            } catch (Throwable ignored) {}
        }
        launchSpeechDialogFallback(lastSpeechLang);
    }

    private void launchSpeechDialogFallback(String lang) {
        try {
            Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
            intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
            intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
            intent.putExtra(RecognizerIntent.EXTRA_PROMPT, "Habla ahora (" + lang + ")...");
            startActivityForResult(intent, REQ_SPEECH_DIALOG);
        } catch (Throwable e) {
            try {
                JSONObject o = new JSONObject();
                o.put("type", "error");
                o.put("message", "NO_RECOGNIZER");
                emitSpeechEvent(o);
            } catch (Throwable ignored) {}
        }
    }

    private void stopSpeechInternal() {
        if (speechRecognizer != null) {
            try {
                speechRecognizer.stopListening();
                speechRecognizer.cancel();
                speechRecognizer.destroy();
            } catch (Throwable ignored) {}
            speechRecognizer = null;
        }
    }

    private void checkAndInstallApkUpdate(final boolean forceMsg) {
        if (updateCheckRunning) return;
        updateCheckRunning = true;
        new Thread(new Runnable() {
            @Override
            public void run() {
                try {
                    String metaStr = httpGetString(META_URL + "?t=" + System.currentTimeMillis());
                    if (metaStr == null) return;
                    JSONObject meta = new JSONObject(metaStr);
                    final long remoteCode = meta.optLong("version_code", 0L);
                    final String remoteName = meta.optString("version_name", "");
                    final long localCode = getCurrentVersionCode();
                    if (remoteCode <= localCode) {
                        if (forceMsg) {
                            runOnUiThread(new Runnable() {
                                @Override
                                public void run() {
                                    Toast.makeText(MainActivity.this, "✅ Vantage English al día (v" + getCurrentVersionName() + ")", Toast.LENGTH_SHORT).show();
                                }
                            });
                        }
                        return;
                    }
                    final String url = meta.optString("apk_url", APK_URL);
                    if (downloadApk(url + "?t=" + System.currentTimeMillis())) {
                        runOnUiThread(new Runnable() {
                            @Override
                            public void run() {
                                Toast.makeText(MainActivity.this, "⬆️ Nueva versión v" + remoteName + " descargada. Instalando...", Toast.LENGTH_LONG).show();
                                promptInstallApk();
                            }
                        });
                    }
                } catch (Throwable ignored) {
                } finally {
                    updateCheckRunning = false;
                }
            }
        }, "VantageOTA").start();
    }

    private String httpGetString(String targetUrl) {
        HttpURLConnection conn = null;
        try {
            conn = (HttpURLConnection) new URL(targetUrl).openConnection();
            conn.setRequestProperty("User-Agent", "VantageEnglishApp/4.0");
            conn.setConnectTimeout(6000);
            conn.setReadTimeout(10000);
            if (conn.getResponseCode() == 200) {
                InputStream is = conn.getInputStream();
                ByteArrayOutputStream out = new ByteArrayOutputStream();
                byte[] buf = new byte[4096];
                int r;
                while ((r = is.read(buf)) != -1) out.write(buf, 0, r);
                return new String(out.toByteArray(), StandardCharsets.UTF_8);
            }
        } catch (Throwable ignored) {
        } finally {
            if (conn != null) conn.disconnect();
        }
        return null;
    }

    private boolean downloadApk(String fileUrl) {
        HttpURLConnection conn = null;
        try {
            File dir = new File(getCacheDir(), "updates");
            if (!dir.exists()) dir.mkdirs();
            File out = new File(dir, APK_FILENAME);
            conn = (HttpURLConnection) new URL(fileUrl).openConnection();
            conn.setConnectTimeout(8000);
            conn.setReadTimeout(30000);
            if (conn.getResponseCode() != 200) return false;
            try (InputStream is = conn.getInputStream(); FileOutputStream fos = new FileOutputStream(out)) {
                byte[] buf = new byte[8192];
                int r;
                while ((r = is.read(buf)) != -1) fos.write(buf, 0, r);
            }
            return out.exists() && out.length() > 10000;
        } catch (Throwable e) {
            return false;
        } finally {
            if (conn != null) conn.disconnect();
        }
    }

    private void promptInstallApk() {
        try {
            if (Build.VERSION.SDK_INT >= 26 && !getPackageManager().canRequestPackageInstalls()) {
                Toast.makeText(this, "Autoriza 'Instalar apps desconocidas' para auto-actualizar Vantage English", Toast.LENGTH_LONG).show();
                openInstallUnknownSettings();
                return;
            }
            Uri contentUri = Uri.parse("content://" + ApkFileProvider.AUTHORITY + "/" + APK_FILENAME);
            Intent install = new Intent(Intent.ACTION_VIEW);
            install.setDataAndType(contentUri, "application/vnd.android.package-archive");
            install.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(install);
        } catch (Throwable e) {
            Toast.makeText(this, "Error al abrir instalador: " + e.getMessage(), Toast.LENGTH_LONG).show();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) webView.onResume();
        refreshPermBadge();
        checkAndInstallApkUpdate(false);
    }

    @Override
    protected void onDestroy() {
        stopSpeechInternal();
        if (tts != null) {
            try { tts.stop(); tts.shutdown(); } catch (Throwable ignored) {}
        }
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        refreshPermBadge();
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == REQ_FILE_CHOOSER) {
            if (filePathCallback != null) {
                Uri[] res = WebChromeClient.FileChooserParams.parseResult(resultCode, data);
                filePathCallback.onReceiveValue(res);
                filePathCallback = null;
            }
            return;
        }
        if (requestCode == REQ_SPEECH_DIALOG) {
            if (resultCode == RESULT_OK && data != null) {
                ArrayList<String> list = data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);
                String text = (list != null && !list.isEmpty()) ? list.get(0) : "";
                try {
                    JSONObject o = new JSONObject();
                    o.put("type", "final");
                    o.put("text", text);
                    emitSpeechEvent(o);
                } catch (Throwable ignored) {}
            } else {
                try {
                    JSONObject o = new JSONObject();
                    o.put("type", "error");
                    o.put("message", "CANCELLED");
                    emitSpeechEvent(o);
                } catch (Throwable ignored) {}
            }
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    public class VantageNativeBridge {
        @JavascriptInterface
        public boolean isNativeApp() { return true; }

        @JavascriptInterface
        public String getVersionName() { return getCurrentVersionName(); }

        @JavascriptInterface
        public long getVersionCode() { return getCurrentVersionCode(); }

        @JavascriptInterface
        public void startNativeSpeech(final String lang) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    startSpeechInternal(lang);
                }
            });
        }

        @JavascriptInterface
        public void stopNativeSpeech() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    stopSpeechInternal();
                }
            });
        }

        @JavascriptInterface
        public boolean speakNative(String text, String lang, float rate) {
            if (!ttsReady || tts == null || text == null || text.trim().isEmpty()) return false;
            try {
                Locale loc = Locale.US;
                if (lang != null) {
                    String l = lang.toLowerCase(Locale.ROOT);
                    if (l.startsWith("es")) loc = new Locale("es", "MX");
                    else if (l.contains("gb")) loc = Locale.UK;
                }
                tts.setLanguage(loc);
                tts.setSpeechRate(Math.max(0.6f, Math.min(1.5f, rate <= 0 ? 1.0f : rate)));
                tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "ve_" + System.currentTimeMillis());
                return true;
            } catch (Throwable e) {
                return false;
            }
        }

        @JavascriptInterface
        public void stopNativeSpeak() {
            if (tts != null) {
                try { tts.stop(); } catch (Throwable ignored) {}
            }
        }

        @JavascriptInterface
        public void fetchExternalJson(final String targetUrl, final String callbackId) {
            new Thread(new Runnable() {
                @Override
                public void run() {
                    final String body = httpGetString(targetUrl);
                    final String safeBody = JSONObject.quote(body == null ? "" : body);
                    final String safeCb = JSONObject.quote(callbackId == null ? "" : callbackId);
                    runOnUiThread(new Runnable() {
                        @Override
                        public void run() {
                            if (webView != null) {
                                webView.evaluateJavascript("if (window.__onVantageNativeFetch) { window.__onVantageNativeFetch(" + safeCb + ", " + safeBody + "); }", null);
                            }
                        }
                    });
                }
            }, "VantageFetch").start();
        }

        @JavascriptInterface
        public void saveNativeSecret(String key, String value) {
            if (key == null || key.trim().isEmpty()) return;
            prefs.edit().putString("sec_" + key.trim(), value == null ? "" : value).apply();
        }

        @JavascriptInterface
        public String getNativeSecret(String key) {
            if (key == null || key.trim().isEmpty()) return "";
            return prefs.getString("sec_" + key.trim(), "");
        }

        @JavascriptInterface
        public void scheduleNativeReminders(int h1, int m1, int h2, int m2, String msg) {
            prefs.edit()
                    .putInt("rem_h1", h1)
                    .putInt("rem_m1", m1)
                    .putInt("rem_h2", h2)
                    .putInt("rem_m2", m2)
                    .putString("rem_msg", msg == null ? "" : msg)
                    .apply();
            ReminderReceiver.scheduleDailyAlarms(MainActivity.this, h1, m1, h2, m2, msg);
        }

        @JavascriptInterface
        public void openPermissionsManager() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    showPermissionsDialog();
                }
            });
        }

        @JavascriptInterface
        public void triggerOtaCheck(boolean manual) {
            checkAndInstallApkUpdate(manual);
        }
    }
}
