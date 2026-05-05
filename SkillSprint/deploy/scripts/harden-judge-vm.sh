#!/usr/bin/env bash
set -euo pipefail

# Usage:
#   sudo BACKEND_IP=10.0.0.10 SSH_PORT=22 JUDGE_PORT=2358 bash deploy/scripts/harden-judge-vm.sh

BACKEND_IP="${BACKEND_IP:-}"
SSH_PORT="${SSH_PORT:-22}"
JUDGE_PORT="${JUDGE_PORT:-2358}"

if [[ $EUID -ne 0 ]]; then
  echo "Run as root."
  exit 1
fi

if [[ -z "$BACKEND_IP" ]]; then
  echo "BACKEND_IP is required (the only host allowed to call Judge gateway)."
  exit 1
fi

echo "1) Locking down Docker daemon remote TCP socket..."
mkdir -p /etc/docker
cat >/etc/docker/daemon.json <<'JSON'
{
  "iptables": true,
  "log-driver": "json-file",
  "log-opts": { "max-size": "10m", "max-file": "3" },
  "live-restore": true
}
JSON
systemctl restart docker

echo "2) Enforcing UFW default deny and narrow allowlist..."
ufw --force default deny incoming
ufw --force default allow outgoing
ufw allow "${SSH_PORT}/tcp"
ufw allow from "${BACKEND_IP}" to any port "${JUDGE_PORT}" proto tcp
ufw --force enable
ufw status verbose

echo "3) Hardening SSH daemon settings..."
SSHD_CFG="/etc/ssh/sshd_config"
sed -i 's/^[#[:space:]]*PermitRootLogin.*/PermitRootLogin no/' "$SSHD_CFG" || true
sed -i 's/^[#[:space:]]*PasswordAuthentication.*/PasswordAuthentication no/' "$SSHD_CFG" || true
grep -q '^PermitRootLogin' "$SSHD_CFG" || echo "PermitRootLogin no" >>"$SSHD_CFG"
grep -q '^PasswordAuthentication' "$SSHD_CFG" || echo "PasswordAuthentication no" >>"$SSHD_CFG"
sshd -t
systemctl restart ssh || systemctl restart sshd

echo "4) Verifying Docker TCP API is not listening publicly..."
if ss -lntp | grep -E ':(2375|2376)\s' >/dev/null 2>&1; then
  echo "FAIL: Docker TCP socket is listening. Remove any -H tcp://* dockerd flags."
  exit 1
fi

echo "HARDENING COMPLETE"
