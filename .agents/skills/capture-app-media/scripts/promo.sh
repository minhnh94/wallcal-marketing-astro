#!/bin/zsh
# Hero video: re-encode the WallCal repo's one video (its App Store preview render, with sound) for the web, one per
# locale, plus a poster.
source ${0:a:h}/env.sh
R=${PROMO_RENDERS:-$HOME/Self-help/Swift/WallCal/build/videos/renders}
for l in en de ja zh-Hans; do
  s=${l%-Hans}; out=$ASSETS/video/promo-$s
  ffmpeg -loglevel error -y -i $R/$l/wallcal-preview-$l.mp4 -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p \
    -c:a aac -b:a 128k -movflags +faststart $out.mp4 || exit 1
  # Safari autoplay uses a video-only copy. Keep audio on the user-initiated player.
  ffmpeg -loglevel error -y -i $out.mp4 -map 0:v:0 -an -c:v copy -movflags +faststart $out-loop.mp4 || exit 1
  ffmpeg -loglevel error -y -ss 2.6 -i $out.mp4 -frames:v 1 -q:v 3 $out-poster.jpg    # calendar on the wallpaper, first caption
done
