#!/usr/bin/env bash
# usage: run.sh <id> <cmd...>   – protokolliert Zeit, Befehl, cwd, Ausgabe, Exitcode; überschreibt nie (Wiederholung → -wdhN)
id="$1"; shift; L=/home/claude/qs04/logs
if [ -e "$L/$id.log" ]; then n=1; while [ -e "$L/$id-wdh$n.log" ]; do n=$((n+1)); done; id="$id-wdh$n"; fi
{ echo "# id: $id"; echo "# start: $(date -u +%FT%TZ)"; echo "# cwd: $PWD"; echo "# cmd: $*"; } > "$L/$id.log"
bash -c "$*" >> "$L/$id.log" 2>&1; rc=$?
{ echo "# end: $(date -u +%FT%TZ)"; echo "# exit: $rc"; } >> "$L/$id.log"
echo "$rc" > "$L/$id.exit"; tail -n 60 "$L/$id.log"; exit $rc
