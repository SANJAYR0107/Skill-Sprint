#!/usr/bin/env bash
set -euo pipefail

if [[ "${EUID:-$(id -u)}" -ne 0 ]]; then
  echo "Run as root: sudo bash deploy/scripts/install-judge-vm-systemd.sh"
  exit 1
fi

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"

install -m 0644 "$ROOT_DIR/deploy/systemd/skillsprint-judge0.service" /etc/systemd/system/skillsprint-judge0.service
install -m 0644 "$ROOT_DIR/deploy/systemd/judge-security-check.service" /etc/systemd/system/judge-security-check.service
install -m 0644 "$ROOT_DIR/deploy/systemd/judge-security-check.timer" /etc/systemd/system/judge-security-check.timer

systemctl daemon-reload
systemctl enable --now skillsprint-judge0.service
systemctl enable --now judge-security-check.timer

echo
echo "Judge VM services installed and started."
systemctl --no-pager --full status skillsprint-judge0.service | sed -n '1,12p'
systemctl --no-pager --full status judge-security-check.timer | sed -n '1,12p'
