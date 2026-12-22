#!/usr/bin/env bash
# check-version.sh [expected] — fail unless every place that holds the plugin version agrees (and equals [expected]).
set -euo pipefail
main=$(grep -l "Plugin Name:" ./*.php | head -1)
declare -a rows
rows+=("package.json|$(node -p "require('./package.json').version")")
rows+=("$main header|$(grep -iE '^[[:space:]*]*Version:' "$main" | head -1 | sed -E 's/.*Version:[[:space:]]*//I' | tr -d '[:space:]')")
rows+=("readme.txt Stable tag|$(grep -iE '^Stable tag:' readme.txt | head -1 | sed -E 's/.*Stable tag:[[:space:]]*//I' | tr -d '[:space:]')")
if [ -f config/plugin.php ]; then
  rows+=("config/plugin.php|$(grep -oE "['\"]version['\"][[:space:]]*=>[[:space:]]*['\"][^'\"]*" config/plugin.php | head -1 | sed -E "s/.*['\"]//")")
fi
while read -r f; do
  v=$(node -p "require('./$f').version ?? ''"); [ -n "$v" ] && rows+=("$f|$v")
done < <(find src -name block.json -not -path '*/node_modules/*' 2>/dev/null)

want="${1:-}"; first=""; bad=0
for r in "${rows[@]}"; do
  name="${r%%|*}"; v="${r#*|}"; printf '  %-28s %s\n' "$name" "$v"
  [ -z "$first" ] && first="$v"
  [ "$v" = "$first" ] || bad=1
  [ -n "$want" ] && [ "$v" != "$want" ] && bad=1
done
if [ "$bad" = 1 ]; then echo "Version numbers differ${want:+ from $want} — run the Release workflow, which sets them all." >&2; exit 1; fi
echo "version=$first"
