#!/bin/bash
set -e

NETWORK="testnet"
SOURCE_ACCOUNT="${1:-YOUR_SOURCE_ACCOUNT}"

echo "🚀 Deploying to Stellar Testnet..."
echo "Network: $NETWORK"
echo "Source: $SOURCE_ACCOUNT"

CONTRACT_ID=$(stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/stellar_digital_identity_optimized.wasm \
  --source $SOURCE_ACCOUNT \
  --network $NETWORK)

echo ""
echo "✅ Contract deployed successfully!"
echo "📝 Contract ID: $CONTRACT_ID"
echo ""
echo "Save this Contract ID to your .env file!"
echo "CONTRACT_ID=$CONTRACT_ID"
