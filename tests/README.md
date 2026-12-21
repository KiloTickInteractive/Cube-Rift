# Cube Rift tests

GitHub runs these on every push (workflow "Cube Rift tests"): the regress, every feature test and the HUD layout check,
against `index.html` plus any `cube-rift-v*.html` changed in that push. Logs and screenshots are kept as the run's
"test-logs" artifact. To test one build by hand, open Actions -> Cube Rift tests -> Run workflow and type the file name.

Locally: `npm install --no-save playwright && npx playwright install chromium && bash tests/run-all.sh cube-rift-v23.84.html`

- `checks/*.eval.js` run inside the game page through `run-eval.js` and return PASS / FAIL / SKIP lines.
- Tests written for a newer build than the one under test SKIP themselves where they can; older feature tests may still
  expect values a later balance change replaced, so read the log before treating a failure as a bug.
