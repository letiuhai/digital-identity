#!/bin/bash
set -e

NETWORK="${1:-testnet}"
CONTRACT_ID="${2:-YOUR_CONTRACT_ID}"
ADMIN="${3:-YOUR_ADMIN_ADDRESS}"

echo "🔧 Initializing contract..."
echo "Network: $NETWORK"
echo "Contract: $CONTRACT_ID"
echo "Admin: $ADMIN"

stellar contract invoke \
  --id $CONTRACT_ID \
  --source $ADMIN \
  --network $NETWORK \
  -- \
  initialize \
  --admin $ADMIN

echo "✅ Contract initialized successfully!"
