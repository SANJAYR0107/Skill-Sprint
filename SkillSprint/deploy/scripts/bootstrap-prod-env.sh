#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"

copy_if_missing() {
  local src="$1"
  local dst="$2"
  if [[ -f "$dst" ]]; then
    echo "skip: $dst already exists"
    return
  fi
  cp "$src" "$dst"
  echo "created: $dst"
}

copy_if_missing "$ROOT_DIR/backend/.env.production.example" "$ROOT_DIR/backend/.env"
copy_if_missing "$ROOT_DIR/infra/judge0/.env.production.example" "$ROOT_DIR/infra/judge0/.env"

echo
echo "Next:"
echo "1) Edit backend/.env and infra/judge0/.env with real secrets."
echo "2) Ensure backend JUDGE_API_KEY matches judge0 JUDGE_AUTH_TOKEN."
