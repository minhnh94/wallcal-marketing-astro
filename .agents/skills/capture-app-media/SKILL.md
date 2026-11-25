---
name: capture-app-media
description: Recapture WallCal product media for this landing page — screenshots, Expert add-on clips, OG cards, and the hero promo video — from the real macOS app with demo calendar data over a branded backdrop. Use when the app UI changed, when asked to retake screenshots/videos/GIFs, or to regenerate social preview images.
---

# Capture WallCal media

Real captures of the running app, never mockups. Personal calendars stay hidden; a branded window replaces the user's wallpaper.

## Pieces (`scripts/`)

| File | Role |
|---|---|
| `env.sh` | Paths and window geometry. `WORK` (default `<repo>/.capture`, gitignored), `APP`, `SCREEN`. |
| `build-tools.sh` | Compiles the Swift helpers, `democal` included, into `$WORK/bin`. `BUILD_APP=1` also builds WallCal (scheme `WallCal-setapp`, Debug) into `$WORK/dd`. |
| `democal.swift` | Writes `$WORK/demo.json`: the Work/Personal/Fitness calendars filling the current month, and an Errands list. WallCal's Debug build takes it as `-demoData` and holds it in memory; no calendar is read or written. |
| `bgwin.swift` | Full-screen gradient window at desktop level −1, standing in for the wallpaper. The `pattern` arg adds rings, stripes and dots so the glass, transparent and blurred appearances look clearly different. |
| `sck.swift` | ScreenCaptureKit. `sck shot out.png` captures only the WallCal and bgwin windows at 2× (5120×2880 on a 2560×1440 display). `sck rec out.mov secs` records. |
| `launch.sh` | Relaunches WallCal with only the demo data (`-demoData`), with setting overrides as arguments. `ONLY_FIRST=1` keeps just the Work calendar. |
| `capture.sh` | Captures every state the site uses: month, weekly, nine add-on states, and three pattern appearances. |
| `export.sh` | Crops the captures into `public/my-assets/shots/*.jpg`. |
| `video.sh` | Renders `addon_clips.py` (7 looping clips with caption overlays), then copies MP4, WebM and posters into `public/my-assets/addon`. |
| `promo.sh` | Hero video. Re-encodes the WallCal repo's one video (`build/videos/renders/<locale>/wallcal-preview-<locale>.mp4`, its App Store preview, made by that repo's `promo-video` pipeline) to `public/my-assets/video/promo-{en,de,ja,zh}.mp4` with sound, plus a poster from 2.6s. The hero autoplays it muted on a loop; "Watch with sound" restarts it with sound and native controls. |
| `og.sh` / `og.swift` | Renders the 1200×630 social cards for en/de/ja/zh. |
| `restore.sh` | Stops the helpers and puts back the settings saved before capturing. |

## Run

```bash
S=.agents/skills/capture-app-media/scripts
W=.capture                                 # gitignored; env.sh's $WORK
# Build from a clean export of WallCal main, so uncommitted work in the WallCal repo stays out of the shots
rm -rf $W/src && mkdir -p $W/src && git -C ~/Self-help/Swift/WallCal archive main | tar -x -C $W/src
BUILD_APP=1 WALLCAL_SRC=$PWD/$W/src $S/build-tools.sh
source $S/env.sh
defaults export app.minhnh.WallCal-setapp $WORK/prefs-backup.plist   # restore.sh puts these settings back
democal $WORK/demo.json                    # the demo data launch.sh passes to every launch
$S/capture.sh                              # every state except the quick-edit panel
# Quick-edit panel: see "Quick-edit shot" below; it writes $SHOTS/add-edit.png, which export.sh crops
$S/export.sh && $S/video.sh && $S/og.sh
$S/promo.sh                                # only when the WallCal repo has new promo renders
$S/restore.sh
```

Then look at every output before committing: read the JPGs, and pull a few frames from each video with `ffmpeg -vf select=…,tile`.

## Quick-edit shot

Computer use can't target the Debug build (an accessory app with no Dock icon isn't offered by `request_access`), so post the clicks yourself. The terminal needs Accessibility.

1. Relaunch with the capture base args plus `-calendarViewMode monthly -quickEditLastKind "<string>event</string>"`. The panel starts on the first demo calendar, Work; under `-demoData` the picker lists only demo calendars.
2. `osascript -e 'tell application "Finder" to activate'`. In background mode WallCal sees desktop clicks through a global monitor, so Finder must be frontmost. With the terminal in front, nothing happens.
3. Double-click the empty lower part of the Nov 26 cell (point 1560,1090 for the `WIN` frame) with a CGEvent helper that sets `mouseEventClickState` 1 then 2.
4. `osascript -e 'tell application "System Events" to keystroke "Coffee with Maya"'`, then `$BIN/sck shot $SHOTS/add-edit.png`.
5. Don't press Add. `restore.sh` quits the app, which drops the draft.

## Gotchas (all hit in practice)

- **Ask first.** This drives the user's real desktop. Get their go-ahead.
- **No calendar is touched.** Demo data reaches the Debug build as `-demoData` and stays in its memory, so there are no Calendar or Reminders prompts and nothing to delete afterwards. Writing demo calendars into the user's database was dropped on 2026-11-23: with iCloud Calendars on, macOS's sync (`dataaccessd`) deleted every "On My Mac" calendar on its own, the user's included. Don't bring it back.
- **Personal data.** Under `-demoData` the app shows none of the user's calendars. Still delete any capture that shows real events, names or the user's wallpaper (it may be copyrighted art).
- **Overrides.** `-key value` arguments land in the argument domain as strings. Wrap typed values in plist XML (`'<true/>'`, `'<integer>7</integer>'`). Place the window with both `-designatedWindowScreen "$WIN"` and `-"$FRAME_KEY" "$FRAME"` (see `env.sh`). At launch the app reads the frame autosave key, and it only applies `designatedWindowScreen` when a monitor changes; passing just one leaves the window at the user's saved spot.
- **Debug build.** `build-tools.sh` builds the `WallCal-setapp` scheme: the process is `WallCal-setapp` (`PROC` in `env.sh`), but the bundle name is still "WallCal", so `sck` still matches it. It shares the settings domain `app.minhnh.WallCal-setapp` with an installed Setapp WallCal, so export that domain first (see Run); `restore.sh` imports it back.
- **Shared screen.** Other Claude sessions may be recording the same screen or holding the computer-use lock. Message them before capturing; a TCC prompt or a relaunching WallCal would land in their footage.
- **Builds.** `xcodebuild` once failed with "Too many open files in system", a transient spike; rerunning worked.
- **SCK.** `sck shot` sometimes fails with error -3811, or returns a black backdrop right after bgwin starts. Check the contact sheet and retake those frames.
- **Settings keys.** `calendarViewMode` monthly|weekly, `backgroundAppearance` nativeGlass|transparent|blurred, `isWeekViewNext7Days`, `agendaViewStartTime`/`EndTime`, `numberOfDaysInWeekView`, `newWeekStartsOn` (1 = Sun, 2 = Mon), `IsTimeFormat24Hour`, `isHidingTodolistView`, `isHidingCalendarView`, `CalendarDisplayState`/`ReminderDisplayState` (dict of id → bool). Check the app's Defaults keys if a shot looks unchanged.
- **bgwin.**
  - Start it with `nohup … & disown`. A child process left on the shell hangs the Bash tool.
  - The first capture after a restart can come out black. `capture.sh` takes a throwaway `_warm.png` first.
  - `sck` matches windows by owning app name ("WallCal", "bgwin"), not window title.
- **Crops.** The crop values in `export.sh` and `addon_clips.py` assume the `WIN` frame on a 2560×1440@2× main display. On another display, or if the app layout changes, re-derive them from a downscaled preview of the raw PNGs. `sidebar.jpg` is 2:3 to match its bento card: it runs from the month name through the mini calendar into the event list, leaving out the big date header, because the whole sidebar is about 1:2.2.
- **Text size.** The app scales text with window size (relative to 1100×700, clamped 1–2.5×, times `calendarTextSize`). Small windows give tiny text on the site, so keep the large `WIN`.
- **Encoders.** Local ffmpeg has `libx264` and `libvpx-vp9` but no `libwebp`, so the site uses MP4 + WebM `<video>` instead of GIF/WebP.
- **Localized media.** Captures are English UI. For a localized set, add (untested) `-AppleLanguages '(de)'` (or ja, zh-Hans) to the launch args, write to a per-locale folder, and give the overlay captions in `video.sh` / `addon_clips.py` translated text.
- **Restore.** Note the user's WallCal window frame before you start, and relaunch with that `-designatedWindowScreen` at the end. If an older run left DemoCal with Calendars/Reminders access in System Settings, tell the user; they remove it themselves.
