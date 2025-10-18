#!/bin/bash
set -e

NETWORK="${1:-testnet}"
CONTRACT_ID="${2:-YOUR_CONTRACT_ID}"
OWNER="${3:-YOUR_OWNER_ADDRESS}"
DID="${4:-did:stellar:example}"
METADATA_HASH="${5:-QmExampleHash}"

echo "👤 Registering identity..."
stellar contract invoke \
  --id $CONTRACT_ID \
  --source $OWNER \
  --network $NETWORK \
  -- \
  register_identity \
  --owner $OWNER \
  --did "$DID" \
  --metadata_hash "$METADATA_HASH"

echo "✅ Identity registered!"
