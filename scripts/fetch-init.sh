#!/usr/bin/env bash
# Fetch pricing, trial period, and terms of service from the Seven23 API.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CACHE_DIR="$ROOT/.cache"
OUT="$CACHE_DIR/init.json"
TMP="$OUT.tmp"
URL="https://api.seven23.io/api/init"

mkdir -p "$CACHE_DIR"

if curl -fsS -X GET "$URL" -H "accept: */*" -o "$TMP"; then
  mv "$TMP" "$OUT"
  echo "Fetched init data → ${OUT#"$ROOT/"}"
else
  status=$?
  rm -f "$TMP"
  if [[ -f "$OUT" ]]; then
    echo "Warning: could not fetch $URL (exit $status); using cached ${OUT#"$ROOT/"}" >&2
    exit 0
  fi
  echo "Warning: could not fetch $URL (exit $status); pricing and terms will use fallbacks" >&2
  exit 0
fi
