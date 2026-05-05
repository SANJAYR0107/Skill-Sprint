#!/usr/bin/env bash
set -euo pipefail

if [[ -z "${REDIS_URL:-}" ]]; then
  echo "REDIS_URL is not set in environment."
  exit 1
fi

REDIS_HOST=$(echo "$REDIS_URL" | sed -E 's#redis://([^:@/]+(:[^@/]+)?@)?([^:/]+).*#\3#')
if [[ -z "$REDIS_HOST" ]]; then
  echo "Could not parse redis host from REDIS_URL"
  exit 1
fi

echo "Blocking egress to Redis host: $REDIS_HOST"
sudo iptables -A OUTPUT -d "$REDIS_HOST" -j REJECT
echo "Redis outage simulation active."
echo "To recover: sudo iptables -D OUTPUT -d $REDIS_HOST -j REJECT"
