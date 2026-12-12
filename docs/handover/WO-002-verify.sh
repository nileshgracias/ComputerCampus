#!/usr/bin/env bash
# WO-002 – Nachprüfung der Herkunftsangaben in ATTRIBUTION.md (Prüfwerkzeug, kein Anwendungscode).
# Aufruf aus dem Repository-Wurzelverzeichnis: bash docs/handover/WO-002-verify.sh
# Benötigt: git, sha256sum, Netzzugriff auf github.com. Exit-Code 0 nur, wenn alle Prüfungen bestehen.
set -u
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
fail=0
ok(){ echo "[PASS] $*"; }
ko(){ echo "[FAIL] $*"; fail=1; }
LIC_SHA=28a9529c7d0bb4dc51f4bf5c116a3d16ef247a052f7591466768ddf563fd1cf5
# repo  commit(index.html)  licence-commit  ziel  status
while read -r repo commit liccommit dir status; do
  [ -d "$TMP/$repo" ] || git clone -q "https://github.com/altra102/$repo" "$TMP/$repo" || { ko "$repo: Klonen fehlgeschlagen"; continue; }
  g="git -C $TMP/$repo"
  $g cat-file -e "$commit^{commit}" 2>/dev/null && ok "$repo: Commit $commit vorhanden" || ko "$repo: Commit $commit fehlt"
  $g cat-file -e "$liccommit^{commit}" 2>/dev/null && ok "$repo: Lizenz-Commit $liccommit vorhanden" || ko "$repo: Lizenz-Commit fehlt"
  head=$($g rev-parse HEAD)
  [ "$($g log -1 --format=%H HEAD -- index.html)" = "$commit" ] && ok "$repo: index.html seit $commit unverändert bis HEAD ${head:0:7}" || ko "$repo: index.html im Original nach $commit geändert"
  orig_sha=$($g show "$commit:index.html" | sha256sum | cut -d' ' -f1)
  $g show "$liccommit:LICENSE" | grep -q "Attribution-ShareAlike 4.0 International" && ok "$repo: LICENSE ist CC BY-SA 4.0" || ko "$repo: LICENSE nicht CC BY-SA 4.0"
  [ "$($g show HEAD:LICENSE | sha256sum | cut -d' ' -f1)" = "$LIC_SHA" ] && ok "$repo: LICENSE-Prüfsumme wie dokumentiert" || ko "$repo: LICENSE-Prüfsumme abweichend"
  [ "$(sha256sum "games/$dir/LICENSE" | cut -d' ' -f1)" = "$LIC_SHA" ] && ok "games/$dir/LICENSE identisch mit Original-LICENSE" || ko "games/$dir/LICENSE fehlt oder weicht ab"
  cc_sha=$(sha256sum "games/$dir/index.html" | cut -d' ' -f1)
  if [ "$status" = unveraendert ]; then
    [ "$cc_sha" = "$orig_sha" ] && ok "games/$dir/index.html byte-identisch mit Original (unverändert korrekt)" || ko "games/$dir/index.html weicht vom Original ab, ist aber als unverändert gekennzeichnet"
  else
    [ "$cc_sha" != "$orig_sha" ] && ok "games/$dir/index.html weicht vom Original ab (bearbeitet korrekt)" || ko "games/$dir/index.html ist identisch, aber als bearbeitet gekennzeichnet"
  fi
  grep -q "$commit" ATTRIBUTION.md && ok "ATTRIBUTION.md nennt Commit $commit" || ko "ATTRIBUTION.md nennt Commit $commit nicht"
  grep -q "$orig_sha" ATTRIBUTION.md && ok "ATTRIBUTION.md nennt Prüfsumme des Originals" || ko "ATTRIBUTION.md nennt Prüfsumme nicht"
done <<'LIST'
maustraining_ikg 32c3b5716390e5f5d1812690b83a8b70ef65f19f 040954e39091f850364905a1fea0d655d32ef5ff maus bearbeitet
maustraining_ikg 32c3b5716390e5f5d1812690b83a8b70ef65f19f 040954e39091f850364905a1fea0d655d32ef5ff touchpad bearbeitet
tastatur_training 7607ac5e72d15ce27899de8c72f6b895fd321062 4ded8c7229f574a32103a89cb7a5d1cabde28653 tastatur unveraendert
tipp-rennen-sonderzeichen 1d0dd942378852b017bdb18eef03df8e9861295c cf2f2e0e2ff3923dbb7f681156a1a39c9a7e2d9d tipp-rennen unveraendert
LIST
# Importcommits in diesem Repository: übernommene Datei = Original
for pair in "a703d60 maus maustraining_ikg 32c3b5716390e5f5d1812690b83a8b70ef65f19f" "60ee61e tastatur tastatur_training 7607ac5e72d15ce27899de8c72f6b895fd321062" "6813e43 tipp-rennen tipp-rennen-sonderzeichen 1d0dd942378852b017bdb18eef03df8e9861295c"; do
  set -- $pair
  if git cat-file -e "$1^{commit}" 2>/dev/null; then
    [ "$(git show "$1:games/$2/index.html" | sha256sum)" = "$(git -C "$TMP/$3" show "$4:index.html" | sha256sum)" ] && ok "Import $1 (games/$2) byte-identisch mit Original $4" || ko "Import $1 weicht vom Original ab"
  else
    echo "[SKIP-PFLICHT] Import-Commit $1 nicht im lokalen Verlauf (flacher Klon?) – mit 'git fetch --unshallow' wiederholen"; fail=1
  fi
done
# Touchpad entstand aus maus
git cat-file -e 08d321c^{commit} 2>/dev/null && [ -n "$(git show --stat 08d321c -- games/touchpad/index.html)" ] && ok "Touchpad entstanden in 08d321c" || { echo "[SKIP-PFLICHT] 08d321c nicht verfügbar"; fail=1; }
# Anwendungsdateien gegenüber Basis unverändert
BASE=${BASE:-c1a65c2}
if git cat-file -e "$BASE^{commit}" 2>/dev/null; then
  changed=$(git diff --name-only "$BASE" -- '*.html' '*.js' '*.css')
  [ -z "$changed" ] && ok "Keine HTML/JS/CSS-Datei gegenüber $BASE verändert" || ko "Anwendungsdateien verändert: $changed"
else echo "[SKIP-PFLICHT] Basiscommit $BASE nicht verfügbar"; fail=1; fi
[ $fail -eq 0 ] && echo "GESAMT: BESTANDEN" || echo "GESAMT: NICHT BESTANDEN"
exit $fail
