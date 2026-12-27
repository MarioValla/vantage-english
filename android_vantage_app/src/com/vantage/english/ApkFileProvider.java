package com.vantage.english;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;

import java.io.File;
import java.io.FileNotFoundException;

public class ApkFileProvider extends ContentProvider {
    public static final String AUTHORITY = "com.vantage.english.apkprovider";

    @Override
    public boolean onCreate() {
        return true;
    }

    private File resolveApkFile(Uri uri) {
        if (getContext() == null || uri == null) return null;
        String name = uri.getLastPathSegment();
        if (name == null || name.trim().isEmpty()) {
            name = "VantageEnglish.apk";
        }
        if (name.contains("..") || name.contains("/") || name.contains("\\")) {
            return null;
        }
        File dir = new File(getContext().getCacheDir(), "updates");
        return new File(dir, name);
    }

    @Override
    public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        File file = resolveApkFile(uri);
        if (file == null) {
            throw new FileNotFoundException("Invalid URI: " + uri);
        }
        String m = (mode == null || mode.trim().isEmpty()) ? "r" : mode.trim().toLowerCase();
        if (m.contains("w")) {
            File parent = file.getParentFile();
            if (parent != null && !parent.exists()) parent.mkdirs();
            int pfdMode = ParcelFileDescriptor.parseMode(m);
            return ParcelFileDescriptor.open(file, pfdMode | ParcelFileDescriptor.MODE_CREATE);
        }
        if (!file.exists()) {
            throw new FileNotFoundException("File not found in cache: " + uri);
        }
        return ParcelFileDescriptor.open(file, ParcelFileDescriptor.MODE_READ_ONLY);
    }

    @Override
    public String getType(Uri uri) {
        return "application/vnd.android.package-archive";
    }

    @Override
    public Cursor query(Uri uri, String[] projection, String selection, String[] selectionArgs, String sortOrder) {
        File file = resolveApkFile(uri);
        String[] cols = (projection != null && projection.length > 0)
                ? projection
                : new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE};
        MatrixCursor cursor = new MatrixCursor(cols, 1);
        Object[] row = new Object[cols.length];
        for (int i = 0; i < cols.length; i++) {
            if (OpenableColumns.DISPLAY_NAME.equals(cols[i])) {
                row[i] = (file != null) ? file.getName() : "VantageEnglish.apk";
            } else if (OpenableColumns.SIZE.equals(cols[i])) {
                row[i] = (file != null && file.exists()) ? file.length() : 0L;
            } else {
                row[i] = null;
            }
        }
        cursor.addRow(row);
        return cursor;
    }

    @Override
    public Uri insert(Uri uri, ContentValues values) { return null; }

    @Override
    public int delete(Uri uri, String selection, String[] selectionArgs) { return 0; }

    @Override
    public int update(Uri uri, ContentValues values, String selection, String[] selectionArgs) { return 0; }
}
