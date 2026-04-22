#!/usr/bin/env bash
set -euo pipefail

: "${QORPIQ_API_BASE_URL:?Set QORPIQ_API_BASE_URL}"
: "${QORPIQ_API_KEY:?Set QORPIQ_API_KEY}"
: "${QORPIQ_API_PATH:?Set QORPIQ_API_PATH to the endpoint shared by QorpIQ}"

QUERY_STRING="${1:-cin=U72900PN2020PTC123456}"

curl --get "${QORPIQ_API_BASE_URL%/}/${QORPIQ_API_PATH#/}" \
  --data-urlencode "$QUERY_STRING" \
  -H "Authorization: Bearer $QORPIQ_API_KEY" \
  -H "Accept: application/json"
