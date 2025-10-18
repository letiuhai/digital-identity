#!/bin/bash
set -e

NETWORK="${1:-testnet}"
CONTRACT_ID="${2:-YOUR_CONTRACT_ID}"
HOLDER="${3:-HOLDER_ADDRESS}"

stellar contract invoke \
  --id $CONTRACT_ID \
  --network $NETWORK \
  -- \
  get_credentials \
  --holder $HOLDER
