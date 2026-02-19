#!/bin/bash

echo ""
echo "========================================"
echo "   MetroSathi - Backend Startup"
echo "========================================"
echo ""

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Check if requirements are installed
pip show flask > /dev/null 2>&1
if [ $? -ne 0 ]; then
    echo "Installing dependencies..."
    pip install -r requirements.txt
fi

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo ""
    echo "⚠️  WARNING: .env file not found!"
    echo "Creating .env from .env.example..."
    cp .env.example .env
    echo ""
    echo "Please edit .env with your configuration:"
    echo "  - MongoDB URI"
    echo "  - Email credentials"
    echo "  - JWT secret key"
    echo ""
fi

# Start the server
echo ""
echo "Starting Flask server on http://localhost:5000..."
echo "Press Ctrl+C to stop the server"
echo ""

python app.py
