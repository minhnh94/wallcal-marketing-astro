#!/bin/zsh
# Render the 1200x630 localized social cards (og.jpg, og-de.jpg, og-ja.jpg, og-zh.jpg).
# Delegates to the WallCal repo's Liquid Glass Studio OG renderer (render-og.sh) when available
# so the landing page stays visually unified with the Mac App Store screenshots and new icon;
# falls back to the standalone Swift renderer (og.swift) if the WallCal repo isn't present.
set -euo pipefail
SCRIPT_DIR=${0:A:h}
ASSETS=${ASSETS:-${SCRIPT_DIR:h:h:h:h}/public/my-assets}
WALLCAL_REPO=${WALLCAL_REPO:-$HOME/Self-help/Swift/WallCal}
WALLCAL_OG="$WALLCAL_REPO/.agents/skills/appstore-screenshots/scripts/render-og.sh"

if [[ -x $WALLCAL_OG && -d "$WALLCAL_REPO/build/screenshots/raw/en" ]]; then
  typeset -a mapped=()
  for a in "$@"; do
    [[ $a == zh ]] && mapped+=(zh-Hans) || mapped+=("$a")
  done
  LANDING_ASSETS="$ASSETS" "$WALLCAL_OG" "${mapped[@]}"
  exit 0
fi

# Standalone fallback (env.sh reads optional .capture/screen.txt, so relax errexit while sourcing it)
set +e
source "$SCRIPT_DIR/env.sh"
set -e

render() { # out headA headEm headB tagline size [cjkFontPostScriptName]
  "$BIN/og" "$ASSETS/app-icon.png" "$ASSETS/shots/month.jpg" "$WORK/og.png" "$2" "$3" "$4" "$5" "$6" ${7:+"$7"} &&
  sips -z 630 1200 -s format jpeg -s formatOptions 86 "$WORK/og.png" --out "$ASSETS/$1" >/dev/null
}
render og.jpg    'Your calendar,\n' 'right on' ' your\nwallpaper.' 'Free on the Mac App Store · Included with Setapp' 62
render og-de.jpg 'Dein Kalender,\n' 'direkt auf' ' dem\nHintergrundbild.' 'Kostenlos im Mac App Store · Inklusive mit Setapp' 54
render og-ja.jpg 'カレンダーを、\n' '壁紙の上に。' '' 'Mac App Storeで無料 · Setappでも利用可能' 72 HiraginoSans-W6
render og-zh.jpg '你的日历，\n' '就在壁纸上。' '' 'Mac App Store 免费下载 · Setapp 已收录' 76 PingFangSC-Semibold
