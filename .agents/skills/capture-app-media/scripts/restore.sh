#!/bin/zsh
# Undo the session: stop helpers, put back the settings saved before capturing. The demo data was only ever in memory.
source ${0:a:h}/env.sh
pkill -x $PROC; pkill -x bgwin; sleep 1
# The Debug build shares its settings with an installed Setapp WallCal (same bundle id)
[[ -f $WORK/prefs-backup.plist ]] && defaults import app.minhnh.WallCal-setapp $WORK/prefs-backup.plist
true
