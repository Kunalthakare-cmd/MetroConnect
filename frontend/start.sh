#!/bin/bash

echo ""
echo "========================================"
echo "   MetroSathi - Frontend Startup"
echo "========================================"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

# Start development server
echo ""
echo "Starting development server on http://localhost:5173..."
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev
