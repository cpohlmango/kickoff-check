# Kickoff Check — The Last Call

Four tabs, checked against Rule Book v1.2.3:
- **Kickoff**: counts down to the next NFL kickoff and lists every starting lineup that must be fixed before it locks (A.2.b.a–f every week, A.2.h tanking in Weeks 15–17). A starter ruled Out 24+ hours before kickoff is a penalty, within 24 hours is shame only, and a starter who played and got hurt in the game passes (commissioner's ruling, Dec 14, 2026). The app keeps a log of each player's status before his kickoff and reads Sleeper's game stats to tell these apart.
- **Seeding**: opens with the playoff bracket by the rule book: the championship side (seeds 1–6, with the 3rd-place and two-week pick-9 games) and the consolation side (seeds 7–14, with the two-week Toilet Bowl), week by week, with live scores, winners and what is still to be decided. Below it: playoff seeds by the book's tiebreakers (H.1–H.4), what every finish is worth (payouts, consolation bracket, Toilet Bowl, last-place and fewest-points penalties; draft order and FAAB totals with rollover are on the Draft tab), the book's bracket checked game by game against Sleeper's championship and consolation brackets, and the FAAB amount that comes with every finish (C.e.iii).
- **Draft**: the next rookie draft by the rule book: all four rounds in order (picks 1–8 by Max Points For, 9–14 from the playoffs), who owns every pick, and for each traded pick the trade that moved it (date, week, each manager, what they gave and got: players, picks, FAAB). Also season-end FAAB (rollover plus allotment) and which picks every team owns for the next three drafts.
- **Tanking**: the A.2.h check for every team, Weeks 15–17, offensive slots only (QB, RB, WR, TE, FLEX, Superflex), per the rule book's note on A.2.h. Each offensive starter against the best bench player who could have played the same slot; 50% or more below is flagged for the commissioner, 40–49.9% is listed as a close call. Before Week 15 it shows the numbers for information only.

It reads Sleeper and ESPN directly, refreshes every time it opens, every minute in the 90 minutes before a kickoff, and right after each kickoff. Tap the yellow wheel or pull down to refresh; on a computer press R. Keys 1-4 switch tabs.

## Where it lives
https://cpohlmango.github.io/kickoff-check/ (GitHub Pages, repo cpohlmango/kickoff-check)

## Install it
- **Galaxy / Android (Chrome):** open the address, tap ⋮ → Add to home screen → Install.
- **Galaxy (Samsung Internet):** ☰ → Add page to → Home screen.
- **iPhone / iPad (Safari):** Share → Add to Home Screen.
- **Windows or Mac (Chrome / Edge):** the install icon at the right end of the address bar, or ⋮ → Cast, save and share → Install page as app.
- **Mac (Safari):** File → Add to Dock.

## Update it
On github.com (Chrome, Desktop site on): github.com/cpohlmango/kickoff-check/upload → choose the new file(s) → Commit changes. The app picks it up on its next open.

Upload all of these together so the icon, colors and app match: index.html, manifest.webmanifest, sw.js, README.md, icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png, favicon-48.png.

## Week 16 reseeding
Set to `reseed:"sleeper"` in index.html: the 1 seed plays the lowest-ranked team left (the highest seed number) and the 2 seed the other, the same for 7 and 8. That is what the book's page-1 note says D.2.d means ("consistent with" Sleeper's reseed setting). `reseed:"book"` would pair the 1 seed with the best-ranked team left instead.

## Look
Flat badge: penalty-flag yellow, bar green, ink and white, taken from the app icon (referee with arms out, player at the bar). Version 2026.12.17-3.
