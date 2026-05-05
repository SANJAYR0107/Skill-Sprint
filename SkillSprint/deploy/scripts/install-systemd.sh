#!/usr/bin/env bash
set -euo pipefail

if [[ "${EUID:-$(id -u)}" -ne 0 ]]; then
  echo "Run as root: sudo bash deploy/scripts/install-systemd.sh"
  exit 1
fi

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
INSTALL_BACKEND_SERVICE="${INSTALL_BACKEND_SERVICE:-true}"

install -m 0644 "$ROOT_DIR/deploy/systemd/skillsprint-judge0.service" /etc/systemd/system/skillsprint-judge0.service
install -m 0644 "$ROOT_DIR/deploy/systemd/judge-security-check.service" /etc/systemd/system/judge-security-check.service
install -m 0644 "$ROOT_DIR/deploy/systemd/judge-security-check.timer" /etc/systemd/system/judge-security-check.timer

if [[ "$INSTALL_BACKEND_SERVICE" == "true" ]]; then
  install -m 0644 "$ROOT_DIR/deploy/systemd/skillsprint-backend.service" /etc/systemd/system/skillsprint-backend.service
fi

systemctl daemon-reload
systemctl enable --now skillsprint-judge0.service
if [[ "$INSTALL_BACKEND_SERVICE" == "true" ]]; then
  systemctl enable --now skillsprint-backend.service
fi
systemctl enable --now judge-security-check.timer

echo
echo "Services installed and started."
systemctl --no-pager --full status skillsprint-judge0.service | sed -n '1,12p'
if [[ "$INSTALL_BACKEND_SERVICE" == "true" ]]; then
  systemctl --no-pager --full status skillsprint-backend.service | sed -n '1,12p'
fi
systemctl --no-pager --full status judge-security-check.timer | sed -n '1,12p'
