#!/usr/bin/env bash
# Runs every Cube Rift test against each build given (default index.html). Exit 1 if any test fails.
# t71's charm-drop check is random, so a failing test is retried once before it counts.
set -u
cd "$(dirname "$0")/.."
[ $# -eq 0 ] && set -- index.html
mkdir -p shots; export SHOT_DIR="$PWD/shots"
fail=0; summary=""
run(){ # name, command...
  local name="$1"; shift
  if "$@" > "shots/$name.log" 2>&1 || "$@" > "shots/$name.log" 2>&1; then summary+="PASS $name"$'\n'
  else summary+="FAIL $name"$'\n'; fail=1; echo "----- $name -----"; tail -n 40 "shots/$name.log"; fi
}
for f in "$@"; do
  [ -f "$f" ] || { echo "missing build: $f"; fail=1; continue; }
  abs="$PWD/$f"; tag="$(basename "$f" .html)"
  run "$tag-syntax" node -e '
    const t=require("fs").readFileSync(process.argv[1],"utf8"),vm=require("vm");
    [...t.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m,i)=>new vm.Script(m[1],{filename:"inline-"+i+".js"}));' "$abs"
  for t in tests/regress-*.js tests/t[0-9]*.js tests/hud-tabs-test.js; do run "$tag-$(basename "$t" .js)" node "$t" "$abs"; done
  for c in tests/checks/*.eval.js; do run "$tag-$(basename "$c" .eval.js)" node tests/run-eval.js "$abs" "$c"; done
done
echo; echo "===== summary ====="; printf '%s' "$summary"
exit $fail
