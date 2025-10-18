#!/bin/bash
set -e

echo "🔨 Building Digital Identity contract..."
stellar contract build

echo "✅ Contract built successfully!"
echo "📦 WASM location: target/wasm32-unknown-unknown/release/stellar_digital_identity.wasm"
