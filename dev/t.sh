#!/bin/bash
# bash dev/t.sh <n> <cols> name name ... : runs dev/steps/<n>.mjs, then puts the named pictures on one sheet
# One graphics test at a time on this server (shared lock), and it may not use more than 1500 MB: two at once took the whole machine down on 24 Dec.
O=$HOME/.cache/overcrank; mkdir -p $O; cd "$(dirname "$0")/.."; n=$1; c=$2; shift 2; export XDG_RUNTIME_DIR=/run/user/$(id -u)
# wait while another Chrome (any session's render) is running: together they do not fit in memory
for i in $(seq 180); do pgrep -f 'chrome-headless-shell.*--type=gpu-process' >/dev/null || break; sleep 5; done
if pgrep -f 'chrome-headless-shell.*--type=gpu-process' >/dev/null; then echo 'another Chrome is still running, not starting'; exit 1; fi
flock -w 900 /tmp/gpu-test.lock systemd-run --user --scope -q -p MemoryMax=${MEM:-1500}M -p MemorySwapMax=1200M --nice=5 node dev/play.mjs $O/$n dev/steps/$n.mjs --w=${W:-1024} --h=${H:-576} --q=${Q:-medium} --page=${PAGE:-} 2>&1 | tail -${T:-40}; ~/tools/venv/bin/python dev/sheet.py $O/$n $O/$n.jpg $c "$@"
