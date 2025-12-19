@echo off
echo Starting Mobile Recharge Backend...
cd BACKEND\app
call npm install
call npm run seed
call npm run dev