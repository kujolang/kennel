#!/bin/bash
# Use an isolated Kennel home and three disposable repositories.
set -euo pipefail
cd "$(dirname "$0")/../../.."
export KUJO_BIN="$(command -v kujo)"
tmp=$(mktemp -d)
tmp=$(cd "$tmp" && pwd -P)
trap 'find "$tmp" -depth -delete' EXIT
export KENNEL_HOME="$tmp/tools"
export PATH="$KENNEL_HOME/bin:/usr/bin:/bin:/usr/sbin:/sbin"
export HOME="$tmp"
"$KUJO_BIN" run scripts/install.kujo -- --source . --home "$KENNEL_HOME" --no-modify-path >&2
kennel --version
for repo in shop api docs; do
  mkdir "$tmp/$repo"
  (
    cd "$tmp/$repo"
    git init -q
    kennel init --name "$repo" >&2
    kennel install >&2
    for i in 1 2 3 4 5; do echo 'print(1)' >"sample$i.kujo"; done
    git add -f kennel.toml kennel.lock *.kujo
    git -c user.name=Demo -c user.email=demo@example.invalid commit -qm start
    cp kennel.toml "$tmp/$repo.toml"
    cp kennel.lock "$tmp/$repo.lock"
  )
done
cd "$tmp/shop"
kennel tool install changebucket >&2
test "$(command -v changebucket)" = "$KENNEL_HOME/bin/changebucket"
kennel tool list
count=1
for repo in shop api docs; do
  cd "$tmp/$repo"
  for ((i=1;i<=count;i++)); do echo 'print(2)' >"sample$i.kujo"; done
  result=$(changebucket)
  echo "$result" | grep -Fx -- "- Files changed: $count" >/dev/null
  cmp kennel.toml "$tmp/$repo.toml"
  cmp kennel.lock "$tmp/$repo.lock"
  echo "$repo | $count changed | kennel.toml and kennel.lock identical"
  count=$((count+2))
done
