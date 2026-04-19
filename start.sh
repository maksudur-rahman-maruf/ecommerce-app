#!/bin/bash
echo "Starting ShopZone eCommerce App..."

# Start backend
cd server && npm run dev &
BACKEND_PID=$!

sleep 2

# Start frontend
cd ../client && npm run dev &
FRONTEND_PID=$!

echo ""
echo "Backend:  http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop both servers"

wait $BACKEND_PID $FRONTEND_PID
