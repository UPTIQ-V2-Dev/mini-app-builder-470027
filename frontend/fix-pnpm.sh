#!/bin/bash

echo "🔧 Fixing pnpm ENOENT error..."

# Check if npm is available
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not available"
    exit 1
fi

echo "✅ npm is available"

# Install pnpm globally using npm
echo "📦 Installing pnpm globally..."
npm install -g pnpm

# Verify pnpm installation
if command -v pnpm &> /dev/null; then
    echo "✅ pnpm installed successfully"
    pnpm --version
else
    echo "❌ pnpm installation failed"
    exit 1
fi

# Install dependencies
echo "📦 Installing project dependencies..."
pnpm install

# Build the project
echo "🏗️ Building the project..."
pnpm run build

echo "🎉 Project setup completed successfully!"