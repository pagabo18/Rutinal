package com.pagabo18.rutinal;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.BitmapShader;
import android.graphics.Canvas;
import android.graphics.Matrix;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Shader;
import android.util.Base64;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Imágenes de los ejercicios para el widget de gym. Llegan de dos formas:
 * una URL de la base de ejercicios (se descarga en segundo plano la primera vez)
 * o la foto propia del ejercicio, que la app manda una vez con una clave
 * ("k:clave" en la foto 'gym_live'). Se guardan ya recortadas en cuadrado, chicas
 * y con las esquinas redondeadas, en files/gw_img.
 */
final class GymImages {
    private static final int SIZE = 192;
    private static final int KEEP = 80;
    private static final long RETRY_MS = 10 * 60 * 1000L;
    private static final Set<String> busy = Collections.synchronizedSet(new HashSet<>());
    private static final Map<String, Long> failed = new ConcurrentHashMap<>();

    private GymImages() {}

    private static File dir(Context ctx) {
        File d = new File(ctx.getFilesDir(), "gw_img");
        if (!d.exists()) d.mkdirs();
        return d;
    }

    private static String keyOf(String src) {
        if (src.startsWith("k:")) return src.substring(2).replaceAll("[^A-Za-z0-9]", "");
        return "u" + Integer.toHexString(src.hashCode()) + Integer.toHexString(src.length());
    }

    private static File fileOf(Context ctx, String src) {
        return new File(dir(ctx), keyOf(src) + ".png");
    }

    /** La imagen ya guardada, o null. Si es una URL que falta, la pide en segundo plano y luego refresca el widget. */
    static Bitmap get(Context ctx, String src) {
        if (src == null || src.isEmpty()) return null;
        try {
            File f = fileOf(ctx, src);
            if (f.exists()) {
                Bitmap b = BitmapFactory.decodeFile(f.getAbsolutePath());
                if (b != null) {
                    long now = System.currentTimeMillis();
                    if (now - f.lastModified() > 24 * 3600 * 1000L) f.setLastModified(now);
                    return b;
                }
                f.delete();
            }
            if (src.startsWith("https://")) fetch(ctx.getApplicationContext(), src);
        } catch (Exception ignored) {}
        return null;
    }

    private static void fetch(final Context ctx, final String url) {
        Long when = failed.get(url);
        if (when != null && System.currentTimeMillis() - when < RETRY_MS) return;
        if (!busy.add(url)) return;
        new Thread(() -> {
            boolean ok = false;
            HttpURLConnection c = null;
            try {
                c = (HttpURLConnection) new URL(url).openConnection();
                c.setConnectTimeout(10000);
                c.setReadTimeout(15000);
                c.setInstanceFollowRedirects(true);
                if (c.getResponseCode() == 200) {
                    byte[] bytes = readAll(c.getInputStream(), 4 * 1024 * 1024);
                    ok = bytes != null && save(ctx, url, bytes);
                }
            } catch (Exception ignored) {
            } finally {
                if (c != null) c.disconnect();
                busy.remove(url);
            }
            if (ok) {
                failed.remove(url);
                GymWidgetProvider.refreshAll(ctx);
            } else {
                failed.put(url, System.currentTimeMillis());
            }
        }, "gw-img").start();
    }

    /** Foto propia que manda la app ("data:image/...;base64,..."). */
    static void putData(Context ctx, String key, String dataUrl) {
        if (key == null || dataUrl == null) return;
        String src = "k:" + key;
        if (keyOf(src).isEmpty() || fileOf(ctx, src).exists()) return;
        int comma = dataUrl.indexOf(',');
        if (!dataUrl.startsWith("data:image/") || comma < 0) return;
        try {
            byte[] bytes = Base64.decode(dataUrl.substring(comma + 1), Base64.DEFAULT);
            if (save(ctx, src, bytes)) GymWidgetProvider.refreshAll(ctx);
        } catch (Exception ignored) {}
    }

    private static byte[] readAll(InputStream in, int max) throws Exception {
        try (InputStream is = in; ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            byte[] buf = new byte[16384];
            int n, total = 0;
            while ((n = is.read(buf)) > 0) {
                total += n;
                if (total > max) return null;
                out.write(buf, 0, n);
            }
            return out.toByteArray();
        }
    }

    private static boolean save(Context ctx, String src, byte[] bytes) {
        Bitmap b = shape(bytes);
        if (b == null) return false;
        File f = fileOf(ctx, src), tmp = new File(f.getPath() + ".tmp");
        try (FileOutputStream out = new FileOutputStream(tmp)) {
            b.compress(Bitmap.CompressFormat.PNG, 100, out);
        } catch (Exception e) {
            tmp.delete();
            return false;
        } finally {
            b.recycle();
        }
        if (!tmp.renameTo(f)) { tmp.delete(); return false; }
        prune(ctx);
        return true;
    }

    /** Recorte cuadrado al centro, SIZE px y esquinas redondeadas. */
    static Bitmap shape(byte[] bytes) {
        try {
            BitmapFactory.Options o = new BitmapFactory.Options();
            o.inJustDecodeBounds = true;
            BitmapFactory.decodeByteArray(bytes, 0, bytes.length, o);
            if (o.outWidth <= 0 || o.outHeight <= 0) return null;
            int side = Math.min(o.outWidth, o.outHeight), sample = 1;
            while (side / (sample * 2) >= SIZE) sample *= 2;
            o = new BitmapFactory.Options();
            o.inSampleSize = sample;
            Bitmap src = BitmapFactory.decodeByteArray(bytes, 0, bytes.length, o);
            if (src == null) return null;
            int w = src.getWidth(), h = src.getHeight(), s = Math.min(w, h);
            float scale = (float) SIZE / s;
            Matrix m = new Matrix();
            m.setScale(scale, scale);
            m.postTranslate(-(w - s) / 2f * scale, -(h - s) / 2f * scale);
            BitmapShader sh = new BitmapShader(src, Shader.TileMode.CLAMP, Shader.TileMode.CLAMP);
            sh.setLocalMatrix(m);
            Paint p = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.FILTER_BITMAP_FLAG);
            p.setShader(sh);
            Bitmap out = Bitmap.createBitmap(SIZE, SIZE, Bitmap.Config.ARGB_8888);
            float r = SIZE * 0.14f;
            new Canvas(out).drawRoundRect(new RectF(0, 0, SIZE, SIZE), r, r, p);
            src.recycle();
            return out;
        } catch (Throwable t) {
            return null;
        }
    }

    /** Deja solo las KEEP imágenes usadas más recientemente. */
    private static void prune(Context ctx) {
        try {
            File[] fs = dir(ctx).listFiles((d, n) -> n.endsWith(".png"));
            if (fs == null || fs.length <= KEEP) return;
            Arrays.sort(fs, (a, b) -> Long.compare(b.lastModified(), a.lastModified()));
            for (int i = KEEP; i < fs.length; i++) fs[i].delete();
        } catch (Exception ignored) {}
    }
}
