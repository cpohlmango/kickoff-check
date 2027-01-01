# Kickoff Check — The Last Call

An unofficial optimized reference tool. The commissioner makes every ruling.

Five tabs, checked against Rule Book v1.2.5 (Dec 31, 2026):
- **Kickoff**: counts down to the next NFL kickoff and lists every starting lineup that must be fixed before it locks (A.2.b.a–f every week, A.2.h tanking in Weeks 15–17). A starter ruled Out 24+ hours before kickoff is a penalty, within 24 hours is shame only, and a starter who played and got hurt in the game passes (commissioner's ruling, Dec 14, 2026). The app keeps a log of each player's status before his kickoff and reads Sleeper's game stats to tell these apart.
- **Seeding**: the playoff bracket worked out from the rule book, including what Sleeper can't run. Sleeper supplies each week's points. Drawn like a tournament sheet: on a phone, one big round at a time that you swipe (or tap Week 15, 16, 17), with bracket lines to the next round; on a computer, two sides meeting at the championship in the middle. Full bracket opens the two-sided sheet over the whole screen, turned sideways on an upright phone. Three brackets, with live scores: Championship (seeds 1-6), Consolation (seeds 7-14: Week 15 7v14, 8v13, 9v12, 10v11; Week 16 reseeded so the smallest seed number left plays the biggest; Week 17 Consolation Bowl and a no-stakes game, D.3.a) and Toilet Bowl (the four Week 15 consolation losers: Week 16 semifinals reseeded the same way, then the one-week Toilet Bowl for the two semifinal losers and a no-stakes game for the winners, D.3.b). The two-week 1.09 game (D.2.g) sits below the championship bracket with each week's points and the total. A game is "Not final" until the Wednesday after it (D.1.c), then "Final". A missing score or a Week 17 tie puts a game on hold instead of naming a winner. "Post it to the league" writes the bracket as text for the league chat. Numbered flags mark every spot where Sleeper differs from the book: 1 the 1.09 game, 2 Week 17 consolation and Toilet Bowl games, 3 Week 15 consolation pairings, 4 Week 16 consolation and Toilet Bowl pairings (Sleeper keeps a fixed bracket; the book reseeds), 5 Week 15 championship pairings and 6 Week 16 championship pairings (2-6 only when Sleeper's differ). While Sleeper's consolation games match, each Week 17 box also gives Sleeper's name for it (Finals, 9th, 11th and 13th place). The waiver bar fills from the start of Week 15 until waivers and free agency lock at 12:00 AM ET on the Tuesday after Week 17 (B.3.h, F.1.i, F.2.b), with the days, hours and minutes left inside it and a tick for each waiver run. Below it: FAAB by finish, seeds 1-14 by the book's tiebreakers (tap a team for its tiebreak and what's at stake), what every finish is worth, and how ties were broken.
- **Draft**: the next rookie draft by the rule book: all four rounds in order (picks 1–8 by Max Points For, 9–14 from the playoffs), who owns every pick, and for each traded pick the trade that moved it (date, week, each manager, what they gave and got: players, picks, FAAB). Also season-end FAAB (rollover plus allotment) and which picks every team owns for the next three drafts.
- **Tanking**: the A.2.h check for every team, Weeks 15–17, offensive slots only (QB, RB, WR, TE, FLEX, Superflex), per the rule book's note on A.2.h. Each offensive starter against the best bench player who could have played the same slot; 50% or more below is flagged for the commissioner, 40–49.9% is listed as a close call. The injury review lists every starter who got hurt or didn't play. Started and got hurt: no violation, and any tanking flag is cleared (commissioner, Dec 21, 2026). Didn't play: ruled Out 24+ hours before kickoff is a penalty (A.2.b.e), under 24 hours is shame only (A.2.b.e.i). It uses Sleeper's game stats and snap counts, the injury tags the app saw before and after kickoff, and dated news checks. Before Week 15 it shows the numbers for information only.

- **Taxi**: every taxi squad move by team, manager, date and player; whether the manager called it out in league chat (named the player), called it out late, left it to the commissioner, or never posted it; and every taxi rule checked for each move and each squad (B.1.e i–vii, B.1.a.iv, the commissioner's 9/9/2026 lock and 12/27/2026 reading). Sleeper keeps no record of taxi moves and apps can't read league chat, so moves come from roster snapshots: Sleeper's own chat cards (trade-block posts and the playoff-bracket card), every refresh of this app on this device, and the squads now. Two snapshots that differ give a move and the window it happened in; the more often the app refreshes, the tighter that window. League chat comes from `taxi-evidence.json`, which Claude reads from the league chat and updates. "Add a chat message" saves a newer call-out on this device. The taxi rules and call-out check are the same code as the Commissioners Toolbox's Taxi tab.

It reads Sleeper and ESPN directly, refreshes every time it opens, every minute in the 90 minutes before a kickoff, and right after each kickoff. Tap the yellow wheel or pull down to refresh; on a computer press R. Keys 1-5 switch tabs.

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

Upload all of these together so the icon and app match: index.html, manifest.webmanifest, sw.js, README.md, taxi-evidence.json, favicon.ico, favicon-48.png, icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png. When only the app changed (as with the Taxi tab, Dec 30, 2026), uploading the changed files is enough: index.html, sw.js, README.md and taxi-evidence.json. The v1.2.5 consolation and Toilet Bowl update (Dec 31, 2026) changed index.html, sw.js and README.md.

## The header game
On screens wide enough for it (iPads, laptops and desktops; not phones), an 8-bit football game plays a real matchup from this week in a fixed spot on the right of the header, the same size on every tab. The header text wraps short of it. It starts with your team's game and moves to the next matchup every 2 minutes, or on a tap; each team keeps its own jersey color. The team with more fantasy points scores more often. It's original pixel art drawn live, so there's no image file to upload, and it stops when the page is hidden or the device asks for less motion.

## The icon
`apple-touch-icon.png` is for iPhone, iPad and Safari on a Mac. `icon-maskable-512.png` is for Galaxy and other Android home screens. `icon-192.png` and `icon-512.png` are for Windows and Chrome on a Mac. `favicon.ico` is for browser tabs and Windows shortcuts. The bottom of every tab shows how to save the app on the device you're using. An app that was already saved can keep its old icon until it's removed and added again.

## Week 16 reseeding
Championship: D.2.d (v1.2.4) has the 1 seed play the lowest remaining seed and the 2 seed the highest, where lower means a worse rank. That is `reseed:"sleeper"` in index.html.

Consolation: D.3.a.iv (Dec 21, 2026 book) works the same way: the 7 seed plays the lowest remaining seed, the 8 seed the highest. That is `reseedCons:"sleeper"`. D.2.d's example settles the wording: 4th place is a lower remaining seed than 3rd place.

## Locking results by hand
Both live in `BOOK` in index.html.
- `maxPF`: Max Points For at the end of Week 14, by roster id. It sets rookie picks 1-8 (B.2.d) and is locked so playoff weeks can't move the order.
- `news`: hand-checked injury news by week and player name. `hurt:1` means he left the game injured; `out:"2026-12-20T15:06:00-05:00"` is when he was ruled out; `t` is the note shown.
- `finals`: once a week is final, its scores can be locked here so a late Sleeper correction can't change a result, for example `finals:{15:{8:129.06, 2:128.72}}`. It can also settle a Week 17 tie.

## Look
Flat badge: penalty-flag yellow, bar green, ink and white, taken from the app icon (referee with arms out, player at the bar). Version 2026.12.30-1.
