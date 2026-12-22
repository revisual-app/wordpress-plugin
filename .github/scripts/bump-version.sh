#!/usr/bin/env bash
# bump-version.sh <version> — set the plugin version everywhere it is written:
#   package.json + package-lock.json, src/**/block.json, revisual.php header "Version:",
#   config/plugin.php 'version' => '…', readme.txt "Stable tag:" (and any *_VERSION define in the main file).
# Run from the repo root. Used by the Release workflow; never edit versions by hand.
set -euo pipefail
V="${1:?usage: bump-version.sh 1.4.2}"
[[ "$V" =~ ^[0-9]+\.[0-9]+(\.[0-9]+)?$ ]] || { echo "Not a version like 1.4.2: '$V'" >&2; exit 1; }
main=$(grep -l "Plugin Name:" ./*.php | head -1)
[ -n "$main" ] || { echo "No main plugin file (with 'Plugin Name:') in the repo root" >&2; exit 1; }

npm version "$V" --no-git-tag-version --allow-same-version > /dev/null
sed -i -E "s/^([[:space:]*]*Version:[[:space:]]*).*/\1${V}/I" "$main"
sed -i -E "s/(define\([[:space:]]*['\"][A-Z0-9_]*VERSION['\"][[:space:]]*,[[:space:]]*['\"])[^'\"]*(['\"])/\1${V}\2/" "$main"
sed -i -E "s/^(Stable tag:[[:space:]]*).*/\1${V}/I" readme.txt
if [ -f config/plugin.php ]; then
  sed -i -E "s/(['\"]version['\"][[:space:]]*=>[[:space:]]*['\"])[^'\"]*(['\"])/\1${V}\2/" config/plugin.php
fi
find src -name block.json -not -path '*/node_modules/*' 2>/dev/null | while read -r f; do
  sed -i -E '0,/"version"[[:space:]]*:/s/("version"[[:space:]]*:[[:space:]]*")[^"]*(")/\1'"${V}"'\2/' "$f"   # keeps formatting
done
bash "$(dirname "$0")/check-version.sh" "$V"
