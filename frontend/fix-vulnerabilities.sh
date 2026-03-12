#!/bin/bash

echo "========================================"
echo "RevHire - Fixing npm Vulnerabilities"
echo "========================================"
echo ""

echo "Step 1: Cleaning up old files..."
if [ -d "node_modules" ]; then
    echo "Removing node_modules..."
    rm -rf node_modules
fi

if [ -f "package-lock.json" ]; then
    echo "Removing package-lock.json..."
    rm package-lock.json
fi

echo ""
echo "Step 2: Clearing npm cache..."
npm cache clean --force

echo ""
echo "Step 3: Installing dependencies with updated versions..."
npm install

echo ""
echo "Step 4: Running npm audit fix..."
npm audit fix

echo ""
echo "Step 5: Checking remaining vulnerabilities..."
npm audit

echo ""
echo "========================================"
echo "Fix Complete!"
echo "========================================"
echo ""
echo "To start the application, run: npm start"
echo ""
echo "If there are still vulnerabilities:"
echo "- Check if they are development-only: npm audit --production"
echo "- Force fix (may break things): npm audit fix --force"
echo ""
