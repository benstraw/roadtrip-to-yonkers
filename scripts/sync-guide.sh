#!/usr/bin/env bash
# Copy the guide's Markdown from the estate repo into guide/.
# Usage: scripts/sync-guide.sh [path-to-estate-repo/road-trip-guide]
set -euo pipefail
SRC="${1:-../estate-travel-and-expenses/road-trip-guide}"
DEST="$(dirname "$0")/../guide"
[ -f "$SRC/README.md" ] || { echo "No guide at $SRC" >&2; exit 1; }
rm -rf "$DEST" && mkdir -p "$DEST/days" "$DEST/places"
cp "$SRC"/*.md "$DEST/"
cp "$SRC"/days/*.md "$DEST/days/"
cp "$SRC"/places/*.md "$DEST/places/"
echo "Synced $(find "$DEST" -name '*.md' | wc -l) Markdown files from $SRC"
