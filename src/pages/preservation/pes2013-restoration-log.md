---
title: "PES 2013 (PS3): Copa Movistar 2013 restoration log"
pubDate: '2026-12-01T12:00:00Z'
description: "How the Copa Movistar 2013 pack came back from the dead: every source rescued and every gotcha verified the hard way, from dead Option Files to archive.org uploads."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["PlayStation 3","2013"]
---
# PES 2013 (PS3): Copa Movistar 2013 restoration log

How this pack came back from the dead, the full story of the restoration,
with every gotcha documented so nobody has to pay the "learning tax" again.

## The state of things (Nov 2026)

- PES 2013 PS3 (BLUS31029, US version) on a PS3 with **HEN 3.5.0 / HFW 4.93**
- Game updated to patch 1.04, **no data pack installed**
- Goal: Master League with **Alianza Lima** (the Peruvian league does not
  exist in the game, it needs an Option File)
- Every known source was dead: avv2011's OF (deleted Dropbox), cesar_gc's
  Beta 3.0 / Beta 2.1 (4shared 404), the "Copa Movistar 2014" project
  (never released)

## What was rescued

| Piece | Source | Verification |
|---|---|---|
| `OF_copa_movistar_v2013_dlc5.rar`, diegonm10's Option File (757 save-data folders, 352 MB) | MediaFire, alive since 2013 | SHA-256 matched the published digest; ClamAV 0 infected; no native executables in 3,032 files |
| `PS3_DLC5.0.rar`, PS3-specific Data Pack 5.00 (we6wa6 upload, shared by paul2478) | MediaFire, alive since 2013 | SHA-256 matched; AFS header identical structure to the PS3 DP6 |
| `webMAN_MOD_1.47.50_Installer.pkg` | GitHub releases | SHA-256 matched |

## Gotchas discovered (all verified the hard way)

1. **webMAN MOD 1.47.47 is broken on HFW 4.93**, the plugin does not load
   (ports 80/21 closed, browser gives `80710a06`). Fixed by installing
   1.47.50 via USB. Quick health check: on the XMB, press **SELECT+START**,
   a popup means the plugin loaded.
2. **PC Data Packs do not work on PS3.** PC packs are 168,570,880 bytes and
   the game simply does not recognize them; PS3 packs are 168,370,176 bytes.
   The correct PS3 DP5 file is inside `PS3_DLC5.0.rar`.
3. **PES 2013 wipes the edit data whenever the data pack version changes**
   (including to "no data pack"). The working order is always:
   **Data Pack first → Option File after → Rebuild Database last.**
4. **FTP/USB-copied savedata is invisible until a Rebuild Database.**
   HFW Tools → Service Tools → Rebuild Database (with HEN enabled).
   The recovery-menu route needs the double-beep timing; HFW Tools is easier.
5. **lftp needs `set ftp:ssl-allow off`** for webMAN's FTPD (it rejects
   AUTH TLS). And `curl -T` with a quoted `*` glob does not expand,
   use lftp `mirror -R` for directory trees.
6. **The OF is DLC-5.00 based.** With DP6 installed the rosters scramble
   (player IDs shift between data packs). On DP5 they align.
7. **archive.org and new accounts:** S3/API uploads cannot write to
   `collection:community` (Access Denied), omitting the collection
   defaults to `opensource` + `mediatype:data` and works. `mediatype`
   cannot be modified later (400). Item file lists lag minutes behind
   uploads, do not assume a failed upload from a stale metadata read.
8. **archive.org uploads need a stable network:** single S3 PUT is atomic,
   switching networks mid-upload loses partial progress. Wi-Fi that
   "bursts then collapses" turned a 75-second upload into 1h17m.

## Result

- Master League with **Alianza Lima** playable with coherent squads on the
  author's own console
- Full distribution: GitHub release + Internet Archive mirror + bilingual
  guide (EN/ES) with checksums
- Credits preserved: OF by **diegonm10** (PeSoccerWorld, 2013); DP5 PS3
  upload by **we6wa6** (2013), shared by **paul2478**; webMAN MOD by
  **aldostools** & team
