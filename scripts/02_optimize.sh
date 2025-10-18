#!/bin/bash
set -e

echo "⚡ Optimizing WASM..."
stellar contract optimize \
  --wasm target/wasm32-unknown-unknown/release/stellar_digital_identity.wasm \
  --wasm-out target/wasm32-unknown-unknown/release/stellar_digital_identity_optimized.wasm

echo "✅ Contract optimized!"
echo "📦 Optimized WASM: target/wasm32-unknown-unknown/release/stellar_digital_identity_optimized.wasm"
