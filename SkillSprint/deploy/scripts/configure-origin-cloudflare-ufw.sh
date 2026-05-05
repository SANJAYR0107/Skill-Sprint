#!/usr/bin/env bash
set -euo pipefail

# Locks origin exposure so only Cloudflare can reach the app origin port.
# Usage:
#   sudo ORIGIN_PORT=443 SSH_PORT=22 BACKEND_IP=10.0.0.10 JUDGE_PORT=2358 \
#   bash deploy/scripts/configure-origin-cloudflare-ufw.sh

ORIGIN_PORT="${ORIGIN_PORT:-443}"
SSH_PORT="${SSH_PORT:-22}"
BACKEND_IP="${BACKEND_IP:-}"
JUDGE_PORT="${JUDGE_PORT:-2358}"

if [[ $EUID -ne 0 ]]; then
  echo "Run as root."
  exit 1
fi

if ! command -v ufw >/dev/null 2>&1; then
  echo "ufw is not installed."
  exit 1
fi

tmpdir="$(mktemp -d)"
trap 'rm -rf "$tmpdir"' EXIT

curl -fsSL https://www.cloudflare.com/ips-v4 -o "$tmpdir/ips-v4.txt"
curl -fsSL https://www.cloudflare.com/ips-v6 -o "$tmpdir/ips-v6.txt"

echo "Applying baseline firewall policy..."
ufw --force default deny incoming
ufw --force default allow outgoing
ufw allow "${SSH_PORT}/tcp"

echo "Allowing Cloudflare ranges to origin port ${ORIGIN_PORT}..."
while read -r cidr; do
  [[ -z "$cidr" ]] && continue
  ufw allow proto tcp from "$cidr" to any port "${ORIGIN_PORT}"
done <"$tmpdir/ips-v4.txt"

while read -r cidr; do
  [[ -z "$cidr" ]] && continue
  ufw allow proto tcp from "$cidr" to any port "${ORIGIN_PORT}"
done <"$tmpdir/ips-v6.txt"

if [[ -n "$BACKEND_IP" ]]; then
  echo "Allowing Judge port ${JUDGE_PORT} only from backend IP ${BACKEND_IP}..."
  ufw allow proto tcp from "${BACKEND_IP}" to any port "${JUDGE_PORT}"
fi

# Remove broad allow rules that can bypass Cloudflare origin protection.
while ufw status numbered | grep -qE "(^|[[:space:]])${ORIGIN_PORT}(/tcp)?[[:space:]]+ALLOW[[:space:]]+Anywhere"; do
  rule_no="$(ufw status numbered | awk '/'"${ORIGIN_PORT}"'(\/tcp)?[[:space:]]+ALLOW[[:space:]]+Anywhere/{gsub(/[\[\]]/,"",$1); print $1; exit}')"
  [[ -n "$rule_no" ]] || break
  ufw --force delete "$rule_no"
done

if [[ -n "$BACKEND_IP" ]]; then
  while ufw status numbered | grep -qE "(^|[[:space:]])${JUDGE_PORT}(/tcp)?[[:space:]]+ALLOW[[:space:]]+Anywhere"; do
    rule_no="$(ufw status numbered | awk '/'"${JUDGE_PORT}"'(\/tcp)?[[:space:]]+ALLOW[[:space:]]+Anywhere/{gsub(/[\[\]]/,"",$1); print $1; exit}')"
    [[ -n "$rule_no" ]] || break
    ufw --force delete "$rule_no"
  done
fi

ufw --force enable
echo "Firewall configuration complete."
ufw status verbose
