# Publishing and installing Mera Wird

The app is the `docs/` folder. It needs no account and no internet after the first open.

## 1. Publish it (GitHub Pages, free, about 2 minutes)
1. The repository must be public (GitHub Free only publishes Pages from public repositories).
2. In the repository open Settings, then Pages.
3. Under "Build and deployment" choose "Deploy from a branch". Pick branch `main` and folder `/docs`, then Save.
4. After a minute the link appears at the top of that page. It looks like `https://USERNAME.github.io/mera-wird/`.

Open the link on your own phone first and check that it loads.

## 2. Install it on a phone
**Android (Chrome)**
1. Open the link in Chrome and choose a language.
2. Tap the three dots, then "Install app" (or "Add to Home screen"), then Install.
3. From then on open it from the icon on the home screen.

**iPhone (Safari only)**
1. Open the link in Safari, not in a messaging app's built-in browser and not in Chrome.
2. Tap Share, then "Add to Home Screen", leave "Open as web app" on, then Add.
3. Always open it from the home-screen icon.

Install before counting. The browser copy and the installed copy keep separate counts.

## 3. Using it
- Tap the card for what you are reading, then tap the big button once per recitation.
- The green bar fills up to the daily target (111 by default, change it by tapping "/ 111").
- The flame number is how many days in a row the target was reached.
- The stopwatch is hidden by default. Turn it on in Settings (gear icon), "Show stopwatch".
- The first time it opens it asks for your name, then allows notifications. Tap the bell to set two reminder times. If the day's goal is not finished, it reminds you at those times.
- Notifications from a web app can be delayed or skipped while the app is closed. For a reminder that always rings, tap the bell, then "Add to phone calendar", and open the file it saves.
- On iPhone, notifications only work after the app is added to the Home Screen.

## 4. Keeping data safe
Settings has a Backup box. Copy the text and keep it somewhere safe, for example send it to yourself in a chat. To restore on a new phone, paste it in and tap Restore. Do not clear the browser's site data for this site.

## 5. Updating and reinstalling
Opening the same link again, or installing it again, updates the same app. It does not make a second copy, and your counts stay. Deleting the icon on an iPhone deletes its saved counts, so copy the Backup text first.

To publish a change:
Change the files, then in `docs/sw.js` change the cache name (for example `mera-wird-v3` to `mera-wird-v4`) and commit. GitHub Pages republishes automatically. Phones pick up the new version the next time the app is opened with internet, and show it the time after.

## 6. What is inside
- Quran text and Urdu/English translations come from the `quran-json` package (CC BY 4.0).
- Fonts: Amiri (Arabic) and Noto Nastaliq Urdu, bundled so the app works offline.
- No tracking, no analytics, nothing sent anywhere.

## 7. Version numbers
Each update is saved as the next tag (v1, v2, v3 ...) and listed in `CHANGELOG.md`. Settings in the app shows the number.
