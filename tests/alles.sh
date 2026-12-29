#!/bin/sh
# Alle Tests. Nur wenn hier alles grün ist, darf etwas auf main (= live).
cd "$(dirname "$0")/.." || exit 1
node --test tests/server.test.js && python3 tests/e2e.py && python3 tests/ui.py && echo "ALLES GRUEN"
