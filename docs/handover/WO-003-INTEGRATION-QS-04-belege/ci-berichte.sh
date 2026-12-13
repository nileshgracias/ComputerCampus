# Neuauswertung der echten CI-Berichte (QS-03-Nachweisarchiv, Läufe 49157983054 = run1 und 49159238520 = run2)
# mit dem aktuellen Werkzeugstand (regulärer Pflichtlauf, echtes Manifest qa/qa-manifest.json).
set -u
cd "${QA_DIR:-/home/claude/wt-int/qa}"
for r in run1:ba0258b5af91a03316c17a38cd4a5f7af82082ee:49157983054 run2:642ab1a59cf8544fdc1a479d8614897d69a7094c:49159238520; do
  IFS=: read -r d sha runid <<< "$r"; D=/tmp/qs03-archiv/x/$d/reports
  echo "=== $d (Lauf $runid, Commit $sha)"
  node tools/qa-summary.mjs $D/results-chromium.json $D/results-firefox.json $D/results-webkit.json > /tmp/sum-$d.txt; echo "qa-summary Exit $?"
  grep -E "^\| [FBRLI] –" /tmp/sum-$d.txt; grep -c "^| [FBRL] |" /tmp/sum-$d.txt | sed 's/^/rote Pflichtzeilen: /'
  NEEDS_JSON='{"selftest":{"result":"success"},"browser-tests":{"result":"success"}}' EXPECTED_SHA=$sha EXPECTED_RUN_ID=$runid EXPECTED_RUN_ATTEMPT=1 GITHUB_STEP_SUMMARY= node tools/ci-gate.mjs $D/run-meta-*.json > /tmp/gate-$d.txt; echo "ci-gate Exit $?"; grep -E "CI-Gate|Browser" /tmp/gate-$d.txt | cut -c1-200
done
git -C /home/claude/wt-int checkout -q -- qa/reports 2>/dev/null; true
