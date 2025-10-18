#!/bin/bash
set -e

NETWORK="${1:-testnet}"
CONTRACT_ID="${2:-YOUR_CONTRACT_ID}"
ISSUER="${3:-YOUR_ISSUER_ADDRESS}"
HOLDER="${4:-HOLDER_ADDRESS}"
EXPIRES_AT="${5:-1735689600}"
DATA_HASH="${6:-QmCredentialHash}"

echo "📜 Issuing credential..."
stellar contract invoke \
  --id $CONTRACT_ID \
  --source $ISSUER \
  --network $NETWORK \
  -- \
  issue_credential \
  --holder $HOLDER \
  --issuer $ISSUER \
  --expires_at $EXPIRES_AT \
  --data_hash "$DATA_HASH"

echo "✅ Credential issued!"
