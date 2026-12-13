# Kickoff Check — The Last Call

A phone app (installable web app) that opens straight to the next NFL kickoff and lists every
starting lineup in the league that must be fixed before it locks, checked against
Rule Book v1.2.3 (A.2.b.a–f every week, A.2.h tanking after the Week 14 deadline).
It reads Sleeper and ESPN directly, refreshes every time it opens, every minute in the
90 minutes before a kickoff, and right after each kickoff.

## Put it on your Galaxy (one time, about 5 minutes)
1. On github.com (free account), tap **+ → New repository**. Name it `kickoff-check`, choose **Public**, tap **Create**.
2. Tap **uploading an existing file**, and add all the files from this folder
   (index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png, icon-maskable-512.png). Tap **Commit changes**.
3. Open **Settings → Pages**. Under *Branch* pick **main** and **/(root)**, then **Save**.
   After a minute GitHub shows the address: `https://YOUR-NAME.github.io/kickoff-check/`.
4. Open that address in Chrome or Samsung Internet on the phone, then **⋮ → Install app**
   (Samsung Internet: **☰ → Add page to → Home screen**). It opens full screen from the icon.

To update the app later, upload the new files over the old ones; the phone picks them up on the next open.
No data is stored anywhere but the phone.
