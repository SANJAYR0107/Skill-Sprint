#!/bin/bash
#
# MongoDB Automated Backup Script for SkillSprint
# Usage: ./mongo_backup.sh [BACKUP_DIR]
# Default: BACKUP_DIR=/opt/skillsprint/backups
#
# Features:
#  - Full database dump via mongodump
#  - Compression with gzip
#  - Automatic rotation (delete backups > 30 days)
#  - Logging
#
# Cron example (daily 2 AM UTC):
#   30 2 * * * /opt/skillsprint/deploy/scripts/mongo_backup.sh /opt/skillsprint/backups >> /var/log/skillsprint-backup.log 2>&1
#

set -euo pipefail

# Configuration
BACKUP_DIR="${1:-/opt/skillsprint/backups}"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_NAME="skillsprint_${TIMESTAMP}"
BACKUP_PATH="${BACKUP_DIR}/${BACKUP_NAME}"
RETENTION_DAYS="${RETENTION_DAYS:-30}"
LOG_FILE="${BACKUP_DIR}/backup.log"

# Ensure backup directory exists
mkdir -p "${BACKUP_DIR}"
mkdir -p "${BACKUP_PATH}"

# Log function
log() {
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] $*" | tee -a "${LOG_FILE}"
}

log "=========================================="
log "SkillSprint MongoDB Backup Started"
log "Backup Dir: ${BACKUP_DIR}"
log "Target: ${BACKUP_PATH}"
log "=========================================="

# Get MongoDB connection string
MONGO_URI="${MONGO_URI:-mongodb://localhost:27017/skillsprint}"
log "Using MONGO_URI: ${MONGO_URI}"

# Perform dump
if ! mongodump --uri="${MONGO_URI}" --out="${BACKUP_PATH}" 2>&1 | tee -a "${LOG_FILE}"; then
  log "ERROR: mongodump failed"
  rm -rf "${BACKUP_PATH}"
  exit 1
fi

log "✓ mongodump completed"

# Compress backup
log "Compressing backup..."
if ! tar -czf "${BACKUP_PATH}.tar.gz" -C "${BACKUP_DIR}" "${BACKUP_NAME}" 2>&1 | tee -a "${LOG_FILE}"; then
  log "ERROR: tar compression failed"
  rm -rf "${BACKUP_PATH}"
  exit 1
fi

# Remove uncompressed directory
rm -rf "${BACKUP_PATH}"
log "✓ Compressed to ${BACKUP_PATH}.tar.gz ($(du -sh "${BACKUP_PATH}.tar.gz" | cut -f1))"

# Rotate old backups
log "Rotating backups older than ${RETENTION_DAYS} days..."
DELETED_COUNT=0
while IFS= read -r old_backup; do
  rm -f "${old_backup}"
  ((DELETED_COUNT++))
  log "  Deleted: ${old_backup}"
done < <(find "${BACKUP_DIR}" -maxdepth 1 -name "skillsprint_*.tar.gz" -mtime "+${RETENTION_DAYS}" 2>/dev/null || true)

log "✓ Rotated ${DELETED_COUNT} old backups"

# Summary
BACKUP_SIZE=$(du -sh "${BACKUP_PATH}.tar.gz" | cut -f1)
log "=========================================="
log "✅ Backup Completed Successfully"
log "File: ${BACKUP_PATH}.tar.gz"
log "Size: ${BACKUP_SIZE}"
log "Retention: ${RETENTION_DAYS} days"
log "=========================================="
