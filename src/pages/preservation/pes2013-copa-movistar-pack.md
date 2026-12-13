---
title: "PES 2013 (PS3): Copa Movistar 2013 (Peruvian League) full pack"
seoTitle: 'PES 2013 (PS3): Copa Movistar 2013 | AnthonyLzq'
pubDate: '2026-12-01T12:00:00Z'
description: "Verified Option File and PS3 Data Pack 5.00 installation guide for Master League with Alianza Lima on HEN 3.5.0 / HFW 4.93, documented while restoring the pack."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["PlayStation 3","2013"]
---
# PES 2013 (PS3): Copa Movistar 2013 (Peruvian League) full pack

> **Español:** [README.md](https://github.com/AnthonyLzq/pes2013-ps3-copa-movistar-pack/blob/main/README.md) · **English:** README.en.md

**Option File + PS3 Data Pack 5.00** to play **Master League with Alianza Lima** (or any Peruvian team) with coherent squads, kits, badges and Peruvian stadiums.

Tested and working on **HEN 3.5.0 / HFW 4.93** (December 2026). Should work on any HEN 4.84–4.93 and CFW.

**Download:** [Archive.org](https://archive.org/details/pes-2013-ps3-copa-movistar-2013-pack-blus31029) · [GitHub Releases v1.0.0](https://github.com/AnthonyLzq/pes2013-ps3-copa-movistar-pack/releases/download/v1.0.0/PES2013_PS3_CopaMovistar2013_LigaPeruana_BLUS31029.zip)

## What's included

The full bundle (zip, ~328 MB) is in [Releases](https://github.com/AnthonyLzq/pes2013-ps3-copa-movistar-pack/releases) and includes:

| File | What it is |
|---|---|
| `01_DataPack_5.00_PS3/PS3_DLC5.0.rar` | PS3-specific **Data Pack 5.00** (168 MB) |
| `02_OptionFile_CopaMovistar/OF_copa_movistar_v2013_dlc5.rar` | Option File by diegonm10 (PeSoccerWorld): 757 save-data folders with the full edit database, kits, stadiums and 19 exportable teams (TM01 = ALIANZA LIMA) |
| `03_webMAN_MOD/webMAN_MOD_1.47.50_Installer.pkg` | For installing via FTP from a PC (optional: USB + multiMAN works too) |
| `CHECKSUMS.txt` | SHA-256 of the three files |
| `README.txt` | The installation guide (also below) |

It delivers: the complete Copa Movistar 2013 (all 18 teams), licensed Premier League, Ligue 1, Serie A, Eredivisie, Liga BBVA, Liga ZON Sagres and Bundesliga, Brasileirão, Peruvian stadiums (Monumental, Matute, Nacional, Alberto Gallardo, Garcilaso…) and an updated Peru national team.

## Requirements

- PS3 with **HEN** enabled (HFW 4.84–4.93) or CFW
- PES 2013 **BLUS31029** (US version) updated to **patch 1.04**
- ~800 MB free on the internal HDD

## Installation (the order matters, read to the end)

### Step 1, PS3 Data Pack 5.00

Extract `PS3_DLC5.0.rar` → `dt0f.img` and copy it to:

```
/dev_hdd0/game/BLUS31029_DOWNLOAD/USRDIR/
```

(USB with multiMAN or FTP with webMAN MOD, whatever you prefer; if the folder doesn't exist, create it with that exact name.)

> ⚠️ **CRITICAL WARNING**: PC Data Packs (the ones from pespatchs/ModDB, 168,570,880 bytes) **DO NOT work on PS3**, the game doesn't recognize them (tested). The correct PS3 file is **168,370,176 bytes**. Do not mix them.

### Step 2, Option File

Extract `OF_copa_movistar_v2013_dlc5.rar` → a `PS3/SAVEDATA/` folder with ~750 `BLUS31029*` folders. Copy them **all** to:

```
/dev_hdd0/home/<YOUR_USER>/savedata/
```

(the user you play PES with).

### Step 3, Rebuild Database (mandatory)

Without this step the game **won't see** the manually copied files. With HEN enabled:

```
Network → Hybrid Firmware Tools → Service Tools → Rebuild Database
```

It may take a while if you have many games installed. Don't interrupt it.

### Step 4, Boot the game

**Information → "Data Pack"** must say **5.00**.

> ⚠️ **Gotcha**: if you just changed the Data Pack, the game **wipes the edit data** on boot (PES 2013 behavior). Fix: once Information shows 5.00, copy the **Step 2** folders again and repeat the **Rebuild**. The order that always works: **Data Pack first, Option File after, Rebuild last.**

### Step 5, Verify

- Alianza Lima's squad is coherent (Alianza players in Alianza)
- The Copa Movistar appears in the "2nd division" slot (a cosmetic label the OF author gave it, the full Peruvian league is there)
- Create the **Master League** and pick **Alianza Lima** ⚽

## Notes

- **Verify files** (Mac/Linux): `shasum -a 256 -c CHECKSUMS.txt`. On Windows, use any hash checker with the values from the txt.
- **Don't install Data Pack 6.00** later: it would break the OF again (it's built on DLC 5.00). Only if an OF for DLC 6.00 ever appears.
- **European copy (BLES01709)**: rename the folder to `BLES01709_DOWNLOAD` (documented region trick). The save-data folders come with the BLUS31029 prefix, they may need renaming too (untested).
- **If the game freezes on exit**: webMAN MOD has web commands (`http://YOUR-PS3-IP/quit.ps3` or `/restart.ps3`). If it doesn't respond, hard-reboot with the Power button; nothing is lost.

## Credits

- **Option File**: diegonm10 ([PeSoccerWorld](https://www.pesoccerworld.com) forums, May 2013), based on the work of pesperufutbol (gigiogomez77), garlius (Bundesliga) and the Peruvian editing community.
- **PS3 Data Pack 5.00**: uploaded by we6wa6 (April 2013), shared by [paul2478](http://paul2478pesoptionfiles.blogspot.com/2013/05/data-pack-600.html).
- **webMAN MOD**: aldostools, Matsumot0, NzV & contributors.
- **Packaging and verified guide**: December 2026, HEN 3.5.0 / HFW 4.93.

## Restoration log

How this pack came back from the dead, the full story of the restoration,
with every gotcha documented so nobody has to pay the "learning tax" again.

### The state of things (Nov 2026)

- PES 2013 PS3 (BLUS31029, US version) on a PS3 with **HEN 3.5.0 / HFW 4.93**
- Game updated to patch 1.04, **no data pack installed**
- Goal: Master League with **Alianza Lima** (the Peruvian league does not
  exist in the game, it needs an Option File)
- Every known source was dead: avv2011's OF (deleted Dropbox), cesar_gc's
  Beta 3.0 / Beta 2.1 (4shared 404), the "Copa Movistar 2014" project
  (never released)

### What was rescued

| Piece | Source | Verification |
|---|---|---|
| `OF_copa_movistar_v2013_dlc5.rar`, diegonm10's Option File (757 save-data folders, 352 MB) | MediaFire, alive since 2013 | SHA-256 matched the published digest; ClamAV 0 infected; no native executables in 3,032 files |
| `PS3_DLC5.0.rar`, PS3-specific Data Pack 5.00 (we6wa6 upload, shared by paul2478) | MediaFire, alive since 2013 | SHA-256 matched; AFS header identical structure to the PS3 DP6 |
| `webMAN_MOD_1.47.50_Installer.pkg` | GitHub releases | SHA-256 matched |

### Gotchas discovered (all verified the hard way)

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

### Result

- Master League with **Alianza Lima** playable with coherent squads on the
  author's own console
- Full distribution: GitHub release + Internet Archive mirror + bilingual
  guide (EN/ES) with checksums
- Credits preserved: OF by **diegonm10** (PeSoccerWorld, 2013); DP5 PS3
  upload by **we6wa6** (2013), shared by **paul2478**; webMAN MOD by
  **aldostools** & team
