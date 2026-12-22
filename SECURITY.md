# Security notes

## What the app does and does not do
- No server, no database, no login, no API keys. There is nothing secret in this repository.
- No network requests after the first load. The page may load only its own files (Content-Security-Policy in `docs/index.html`, and `docs/_headers` on hosts that read it).
- No third-party scripts, fonts, trackers or analytics. Fonts and Quran text are bundled.
- User data (counts, streaks, records, custom items) lives only in the phone's browser storage. The Backup box in Settings shows it as plain text. Never commit such a backup.

## Keeping the repository safe
- Use two-factor authentication on the GitHub account.
- Never commit passwords, tokens, keys or personal exports. `.gitignore` blocks the usual file names, but it is a safety net, not a guarantee.
- Turn on secret scanning and push protection in the repository's Security settings, and protect the `main` branch.
- Commit with the GitHub no-reply email address so a personal address is not published in the history.

## Reporting a problem
Open a private security advisory from the repository's Security tab, or contact the repository owner through GitHub.

## Updating
Change a file, change the cache name in `docs/sw.js`, commit. The Quran text in `docs/data.js` is generated from the `quran-json` package and must not be edited by hand.
