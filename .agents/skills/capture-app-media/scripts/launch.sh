#!/bin/zsh
# launch.sh [-key value ...]: relaunch WallCal showing only the demo data (democal), plus any setting overrides.
# Overrides go through NSArgumentDomain; typed values must be plist XML: '<true/>', '<integer>7</integer>', '<string>…</string>'.
# ONLY_FIRST=1 shows just the first demo calendar ("Work").
source ${0:a:h}/env.sh
# The user's own WallCal would show in captures and could take scripted clicks into their real calendars. Never quit it for them.
pgrep -x WallCal >/dev/null && { echo "launch.sh: another WallCal is running; ask the user to quit it" >&2; exit 1; }
[[ -f $WORK/demo.json ]] || { echo "launch.sh: no $WORK/demo.json; run democal first" >&2; exit 1; }
# -demoData replaces the user's calendars and lists with the demo ones, held in memory; nothing is read or saved
demo=$(python3 -I -c "import json,sys,base64
d=json.load(open(sys.argv[1]))
if sys.argv[2]:
    first=d['calendars'][0]['title']; d['calendars']=d['calendars'][:1]; d['events']=[e for e in d['events'] if e['calendar']==first]
print(base64.b64encode(json.dumps(d).encode()).decode())" $WORK/demo.json "$ONLY_FIRST")
pkill -x $PROC; sleep 1
open -n $APP --args -isFirstTimeLaunch '<false/>' -demoData "$demo" "$@"
sleep 4
