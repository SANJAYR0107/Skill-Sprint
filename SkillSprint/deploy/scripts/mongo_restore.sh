#!/bin/bash
#
# MongoDB Restore Script for SkillSprint
# Usage: ./mongo_restore.sh <BACKUP_FILE.tar.gz> [MONGO_URI]
# Example: ./mongo_restore.sh skillsprint_20260217_023000.tar.gz mongodb://localhost:27017/skillsprint
#
# WARNING: This will OVERWRITE existing data in target database.
# Recommended: Test restore in staging environment first.
#

set -euo pipefail

if [ $# -lt 1 ]; then
  echo "Usage: $0 <BACKUP_FILE.tar.gz> [MONGO_URI]"
  echo "Example: $0 skillsprint_20260217_023000.tar.gz mongodb://localhost:27017/skillsprint"
  exit 1
fi

BACKUP_FILE="$1"
MONGO_URI="${2:-${MONGO_URI:-mongodb://localhost:27017/skillsprint}}"
TEMP_EXTRACT_DIR="/tmp/skillsprint_restore_$$"

# Validation
if [ ! -f "${BACKUP_FILE}" ]; then
  echo "ERROR: Backup file not found: ${BACKUP_FILE}"
  exit 1
fi

if [[ ! "${BACKUP_FILE}" =~ \.tar\.gz$ ]]; then
  echo "ERROR: Expected .tar.gz file, got: ${BACKUP_FILE}"
  exit 1
fi

echo "=========================================="
echo "SkillSprint MongoDB Restore"
echo "=========================================="
echo "Backup file: ${BACKUP_FILE}"
echo "Target URI: ${MONGO_URI}"
echo "WARNING: This will overwrite existing data!"
echo ""
read -p "Type 'yes' to continue: " confirmation
if [ "${confirmation}" != "yes" ]; then
  echo "Restore cancelled."
  exit 0
fi

# Extract backup
echo "Extracting backup..."
mkdir -p "${TEMP_EXTRACT_DIR}"
if ! tar -xzf "${BACKUP_FILE}" -C "${TEMP_EXTRACT_DIR}"; then
  echo "ERROR: Failed to extract backup"
  rm -rf "${TEMP_EXTRACT_DIR}"
  exit 1
fi

# Find dump directory (should be skillsprint_TIMESTAMP/dump/)
DUMP_DIR=$(find "${TEMP_EXTRACT_DIR}" -type d -name "dump" | head -1)
if [ -z "${DUMP_DIR}" ]; then
  echo "ERROR: Could not find dump directory in backup"
  rm -rf "${TEMP_EXTRACT_DIR}"
  exit 1
fi

echo "✓ Extracted backup"
echo "Restoring from: ${DUMP_DIR}"

# Perform restore with drop flag
echo "Restoring database (this overrides existing collections)..."
if ! mongorestore --drop --uri="${MONGO_URI}" "${DUMP_DIR}" 2>&1; then
  echo "ERROR: mongorestore failed"
  rm -rf "${TEMP_EXTRACT_DIR}"
  exit 1
fi

# Cleanup
rm -rf "${TEMP_EXTRACT_DIR}"

echo "=========================================="
echo "✅ Restore Completed Successfully"
echo "Database: skillsprint"
echo "=========================================="
echo ""
echo "IMPORTANT: Verify data integrity after restore."
echo "Check: user counts, recent submissions, etc."
