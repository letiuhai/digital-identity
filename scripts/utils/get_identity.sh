#!/bin/bash
set -e

NETWORK="${1:-testnet}"
CONTRACT_ID="${2:-YOUR_CONTRACT_ID}"
OWNER="${3:-YOUR_OWNER_ADDRESS}"

stellar contract invoke \
  --id $CONTRACT_ID \
  --network $NETWORK \
  -- \
  get_identity \
  --owner $OWNER
