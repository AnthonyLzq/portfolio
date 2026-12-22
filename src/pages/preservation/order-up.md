---
title: "Order Up!! (PS3, 2012)"
pubDate: '2026-12-21T12:00:00Z'
description: "Order Up!! (PS3, 2012) preserved and playable: original EU BLES01470 ISO, the makeps3iso rebuild that webMAN mounts, FTP with curl and the full problem/fix table."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["PlayStation 3","2012"]
---
# Order Up!! (PS3, 2012) - preservation and playability

**Platform:** PlayStation 3 (HEN + webMAN) · **Tested on:** PS3 4.93 CEX with PS3HEN 3.5.0 and webMAN MOD 1.47.50e, over WiFi · **Playable: yes** - 1-player confirmed by the owner (2026-12-21); 2-player split-screen pending

Order Up!! (SuperVillain Studios, published by Ignition/Funbox) is a cooking and restaurant-management game: cook, wash dishes, shoo rats and run five restaurants on Port Abello island to 5 stars each. The PS3 port (EU disc serial **BLES01470**) is the only home version with multiplayer: 2-player local split-screen co-op and turn-based versus, no online. The NA digital release was delisted around 2018; the EU/AU PSN listing and the physical disc still exist. The ISO preserved here is the EU image (EN/FR/DE/ES/IT).

## Source used

**Verified primary source:** the owner-provided EU image, `Order Up (Europe) (EnFrDeEsIt).zip` (903,935,970 bytes, SHA-256 `787f308945d38058e5690c384e4e0189698b153114545beb9c489ae337f9c924`), containing `Order Up!! (Europe) (En,Fr,De,Es,It).iso` - SHA-256 `f33c8d05185e41fbc8023dd88ed309a11171008f0815fd36a99db2cb96d3d10e`, 1,347,747,840 bytes, BLES01470 (PARAM.SFO `TITLE_ID`). Its size matches redump's EU entry exactly, but not its MD5/SHA-1: it is the same disc image in a decrypted/repacked variant, not a byte-exact redump dump.

A **rebuilt, mountable copy** is preserved alongside: `02_Order Up (rebuild).iso`, SHA-256 `e67a8b8349ee96fff0826b0227f7666bf86b6c79a13cecf283f92feb9959452a`, 1,078,347,776 bytes, made with `extractps3iso` + `makeps3iso` from [bucanero/ps3iso-utils](https://github.com/bucanero/ps3iso-utils) (macOS release `277db7de`). The original ISO does not mount on webMAN; the rebuild does (see below). The original remains the preservation master.

Both images are in the [Order Up!! PS3 Preservation Pack](https://archive.org/details/order-up-ps3-preservation-pack) on Archive.org; this guide and the disc assets are mirrored at [AnthonyLzq/order-up-ps3-preservation](https://github.com/AnthonyLzq/order-up-ps3-preservation).

## Install (PS3 with HEN)

1. HEN active and webMAN running (HTTP on 80, FTP on 21; the PS3's IP is DHCP - find it on the console or in the router's client list).
2. Upload the ISO to `/dev_hdd0/PS3ISO/` over FTP with **curl**, not lftp:

   ```
   curl -T "02_Order Up (rebuild).iso" \
     "ftp://<ps3-ip>/dev_hdd0/PS3ISO/Order%20Up%20(rebuild).iso" \
     -C - --retry 5 --retry-delay 5
   ```

   `-C -` resumes a partial file, so a dropped WiFi link costs only the lost bytes.
3. Mount it from the XMB (webMAN lists the games in `/dev_hdd0/PS3ISO/` in the game column) or over HTTP: `http://<ps3-ip>/mount.ps3/dev_hdd0/PS3ISO/Order%20Up%20(rebuild).iso` - a successful mount answers HTTP 200 and `/dev_bdvd` shows `PS3_GAME`.

## Problems and fixes

| Problem | Cause | Fix |
|---|---|---|
| webMAN lists the game with no icon and no mount link; mounting resets the connection (HTTP 000), from the XMB it errors | The original ISO's UDF metadata cannot be parsed by webMAN (`7z` reports "Headers Error"; a control ISO such as Heavenly Sword mounts fine) | Rebuild the image with `extractps3iso` + `makeps3iso`; the rebuild mounts (HTTP 200) and plays |
| Uploading to the PS3 crawls at ~27 B/s with lftp | lftp interacts pathologically with webMAN's FTP server (the same file uploads at ~1.3 MB/s with curl) | Use `curl -T … -C -` for every PS3 FTP upload |
| `7z t` on the original ISO reports "Headers Error" / "data after end of archive" | UDF quirk of this image (the last 64 KB sit past the UDF end) | Informational only - files verify and extract; the rebuild removes it |

## Notes

- Controls: DualShock 3 natively; PlayStation Move optional. No Steam Input layout (native PS3 gamepad).
- Trophies: `NPWR02653_00` (TROPDIR inside the disc).
- Disc assets included in `configs/order-up/`: ICON0.PNG (320x176), PIC1.PNG (1920x1080) and SND0.AT3 from the game image.
- The NAS-internal master stays the original ISO; the rebuild is a derived working copy that is also preserved because it is what actually runs on HEN.

## Status

2026-12-21: mounted on the owner's PS3 and launched from the XMB - single player works. Pending: 2-player split-screen confirmation.

## Recurring mount error (observed again 2026-12-21)

| Problem | Cause | Fix |
|---|---|---|
| The XMB entry for the game fails again with a mount error, though it played fine before | The virtual disc mount does not survive a PS3 reboot (and HEN itself must be re-enabled after one) | Re-enable HEN, then mount again: XMB entry → X, or `http://<ps3-ip>/mount.ps3/dev_hdd0/PS3ISO/Order%20Up%20(rebuild).iso` - HTTP 200 and `/dev_bdvd` showing `PS3_GAME` prove the mount. The entry named "Order Up!!" in webMAN's game list IS the rebuild: webMAN shows the game's internal title (PARAM.SFO), not the filename |

## Multiplayer notes

The PS3 port is the only version with local multiplayer: split-screen co-op and turn-based competitive, 2 players, no online (the 3DS version also has it). Confirmed by the owner (2026-12-21):

- The tutorial is single-player only: both players cannot play it at once. It has 4 stages, so a practical split is 2 stages per player.
- After the tutorial and buying your restaurant, 2-player split-screen unlocks. Buying a second chef is NOT required (only if you want one).

No manual is included on the disc; contemporary reviews of this port already reported freezes in co-op, so treat 2P as best-effort.


