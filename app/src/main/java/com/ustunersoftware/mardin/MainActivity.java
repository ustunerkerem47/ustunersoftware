package com.ustunersoftware.mardin;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.ValueCallback;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import java.io.IOException;
import java.util.Collections;

/** Oyunu paketin içinden, internetsiz açar. */
public class MainActivity extends Activity {
    private static final String ALAN = "mardin.oyun";
    private static final int DOSYA = 47;
    private WebView web;
    private ValueCallback<Uri[]> secim;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams p = getWindow().getAttributes();
            p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_NEVER;
            getWindow().setAttributes(p);
        }
        kur();
        webViewKontrol();
    }

    private void kur() {
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(23, 71, 158));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setOnLongClickListener(v -> true);
        web.setHapticFeedbackEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        s.setSupportZoom(false);
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (secim != null) secim.onReceiveValue(null);
                secim = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("audio/*");
                i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                try {
                    startActivityForResult(Intent.createChooser(i, "Şarkı seç"), DOSYA);
                } catch (Exception e) {
                    secim = null;
                    return false;
                }
                return true;
            }

            @Override
            public boolean onConsoleMessage(ConsoleMessage m) {
                Log.i("MardinOyun", m.messageLevel() + " " + m.message() + " (" + m.sourceId() + ":" + m.lineNumber() + ")");
                return true;
            }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!ALAN.equals(u.getHost())) return null;
                String yol = u.getPath();
                if (yol == null || yol.equals("/")) yol = "/index.html";
                try {
                    WebResourceResponse c = new WebResourceResponse(tur(yol), metin(yol) ? "utf-8" : null, getAssets().open("oyun" + yol));
                    c.setResponseHeaders(Collections.singletonMap("Cache-Control", "no-store"));
                    return c;
                } catch (IOException e) {
                    WebResourceResponse c = new WebResourceResponse("text/plain", "utf-8", new java.io.ByteArrayInputStream(new byte[0]));
                    c.setStatusCodeAndReasonPhrase(404, "Yok");
                    return c;
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (ALAN.equals(r.getUrl().getHost())) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl()));
                } catch (Exception ignored) {
                }
                return true;
            }

            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                // Bellek yetmezse uygulama çökmesin, oyun kayıttan yeniden açılsın
                if (v == web) {
                    ((ViewGroup) web.getParent()).removeView(web);
                    web.destroy();
                    kur();
                }
                return true;
            }
        });
        // Android 15'ten beri ekran kenardan kenara açılır: çentiğin altına düğme girmesin
        FrameLayout kok = new FrameLayout(this);
        kok.setBackgroundColor(Color.BLACK);
        kok.addView(web, new FrameLayout.LayoutParams(-1, -1));
        if (Build.VERSION.SDK_INT >= 35) {
            kok.setOnApplyWindowInsetsListener((v, i) -> {
                Insets c = i.getInsets(WindowInsets.Type.displayCutout());
                v.setPadding(c.left, c.top, c.right, c.bottom);
                return i;
            });
        }
        setContentView(kok);
        tamEkran();
        web.loadUrl("https://" + ALAN + "/index.html");
    }

    private static boolean metin(String y) {
        return y.endsWith(".html") || y.endsWith(".js") || y.endsWith(".json") || y.endsWith(".txt");
    }

    private static String tur(String y) {
        if (y.endsWith(".html")) return "text/html";
        if (y.endsWith(".js")) return "text/javascript";
        if (y.endsWith(".json")) return "application/json";
        if (y.endsWith(".jpg")) return "image/jpeg";
        if (y.endsWith(".woff2")) return "font/woff2";
        return "text/plain";
    }

    private void webViewKontrol() {
        if (Build.VERSION.SDK_INT < 26) return;
        PackageInfo p = WebView.getCurrentWebViewPackage();
        if (p == null || p.versionName == null) return;
        int v;
        try {
            v = Integer.parseInt(p.versionName.split("\\.")[0]);
        } catch (NumberFormatException e) {
            return;
        }
        if (v >= 90) return;
        String paket = p.packageName;
        new AlertDialog.Builder(this)
                .setTitle("Güncelleme gerekiyor")
                .setMessage("Oyunun açılması için telefonundaki Android System WebView uygulamasını Google Play'den güncelle.")
                .setPositiveButton("Google Play'i aç", (d, w) -> {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + paket)));
                    } catch (Exception ignored) {
                    }
                })
                .setNegativeButton("Kapat", null)
                .show();
    }

    private void tamEkran() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }

    @Override
    public void onWindowFocusChanged(boolean o) {
        super.onWindowFocusChanged(o);
        if (o) tamEkran();
    }

    @Override
    protected void onActivityResult(int istek, int sonuc, Intent veri) {
        if (istek != DOSYA) {
            super.onActivityResult(istek, sonuc, veri);
            return;
        }
        if (secim == null) return;
        Uri[] u = null;
        if (sonuc == RESULT_OK && veri != null) {
            if (veri.getClipData() != null) {
                int n = veri.getClipData().getItemCount();
                u = new Uri[n];
                for (int k = 0; k < n; k++) u[k] = veri.getClipData().getItemAt(k).getUri();
            } else if (veri.getData() != null) {
                u = new Uri[]{veri.getData()};
            }
        }
        secim.onReceiveValue(u);
        secim = null;
    }

    @Override
    protected void onPause() {
        web.evaluateJavascript("window.duraklat&&duraklat()", null);
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        web.evaluateJavascript("window.devamEt&&devamEt()", null);
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.geriTusu?geriTusu():true", s -> {
            if (!"true".equals(s)) return;
            new AlertDialog.Builder(this)
                    .setMessage("Oyundan çıkmak istiyor musun? Kaydın duruyor.")
                    .setPositiveButton("Çık", (d, w) -> finish())
                    .setNegativeButton("Devam et", null)
                    .show();
        });
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }
}
