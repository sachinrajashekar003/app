# Kashta-Kala — Android Studio Project

Premium Wood Artistry & Project Manager app, packaged as a native Android WebView application.

## Project Structure

```
KashtaKala-Android/
├── app/
│   ├── src/main/
│   │   ├── assets/www/          ← Web app (HTML + CSS + JS)
│   │   │   ├── index.html
│   │   │   ├── css/style.css
│   │   │   └── js/app.js
│   │   ├── java/com/kashta/kala/
│   │   │   └── MainActivity.java   ← WebView host + Android bridge
│   │   ├── res/
│   │   │   ├── layout/activity_main.xml
│   │   │   └── values/  (strings, colors, themes)
│   │   └── AndroidManifest.xml
│   └── build.gradle
├── build.gradle
├── settings.gradle
└── gradle.properties
```

## How to Open in Android Studio

1. Launch **Android Studio** (Hedgehog 2023.1.1 or newer)
2. Choose **Open** → select the `KashtaKala-Android/` folder
3. Wait for Gradle sync to complete
4. Connect a device or start an emulator (API 24+)
5. Click **▶ Run**

## Features Supported Natively

| Feature | Implementation |
|---------|---------------|
| Furniture Catalog | WebView renders HTML/CSS/JS |
| Wood Volume Estimator | JavaScript calculations |
| Quote Builder | In-page form with live totals |
| Invoice Print | `window.print()` → Android PrintManager (PDF-quality) |
| Portfolio + Photo Upload | File chooser via `WebChromeClient` |
| Favorites & Saved Quotes | `localStorage` via `DomStorageEnabled` |
| Pull-to-refresh | `SwipeRefreshLayout` wrapping WebView |
| Back navigation | WebView history stack |

## CDN Dependencies

The app uses two CDN resources (requires internet on first load):
- **Tabler Icons** — `cdn.jsdelivr.net`
- **Google Fonts** — Playfair Display + Plus Jakarta Sans

For fully offline support, download these and add them to `assets/www/`.

## Build Requirements

- Android Studio Hedgehog (2023.1.1) or newer
- JDK 8+
- Android SDK API 34
- Gradle 8.4
