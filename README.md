# Mobile Recharge Application

A full-stack mobile recharge application with React frontend, Node.js/Express backend, and MongoDB database.

## Architecture

```
Frontend (React) → Backend (Express API) → MongoDB → Backend → Frontend
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running on localhost:27017)
- npm or yarn

## Quick Start

### Option 1: Using Batch Scripts (Windows)

1. **Start Backend:**
   ```bash
   start-backend.bat
   ```

2. **Start Frontend (in new terminal):**
   ```bash
   start-frontend.bat
   ```

### Option 2: Manual Setup

1. **Start MongoDB** (ensure it's running on localhost:27017)

2. **Setup Backend:**
   ```bash
   cd BACKEND/app
   npm install
   npm run seed    # Seeds database with sample plans
   npm run dev     # Starts backend on http://localhost:5000
   ```

3. **Setup Frontend:**
   ```bash
   cd FRONTEND
   npm install
   npm run dev     # Starts frontend on http://localhost:5173
   ```

## API Endpoints

### Plans
- `GET /plans` - Get all plans (optional: ?operator=JIO)
- `POST /plans` - Create new plan

### Recharges
- `GET /recharges` - Get all recharge history
- `POST /recharges` - Create new recharge

## Data Flow Verification

1. **Frontend → Backend:** Open browser dev tools and check Network tab for API calls
2. **Backend → MongoDB:** Check backend console for MongoDB connection logs
3. **MongoDB → Backend → Frontend:** 
   - Go to Plans page to see data fetched from MongoDB
   - Complete a recharge to store data in MongoDB
   - Check Dashboard to see stored recharge history

## Testing the Complete Flow

1. Open http://localhost:5173
2. Enter mobile number and select operator
3. Browse plans (fetched from MongoDB)
4. Select a plan and proceed to payment
5. Complete payment (stores recharge in MongoDB)
6. Check Dashboard to see transaction history (fetched from MongoDB)

## Environment Variables

Backend (.env):
```
JWT_SECRET=my_super_secret_key
MONGO_URI=mongodb://localhost:27017/mobile_recharge_db
PORT=5000
```

## Project Structure

```
MOBILE RECHARGE/
├── BACKEND/
│   └── app/
│       ├── src/
│       │   ├── config/db.js      # MongoDB connection
│       │   ├── models/           # Mongoose models
│       │   ├── controllers/      # API controllers
│       │   └── routes/           # Express routes
│       ├── seeds/                # Database seeding
│       └── app.js               # Express server
├── FRONTEND/
│   ├── pages/                   # React pages
│   ├── components/              # React components
│   ├── services/apiService.js   # API communication
│   └── constants.js             # Configuration
└── README.md
```

## Troubleshooting

- **MongoDB Connection Error:** Ensure MongoDB is running on localhost:27017
- **CORS Error:** Backend is configured to allow localhost origins
- **Port Conflicts:** Backend uses port 5000, frontend uses 5173
- **API Errors:** Check backend console for detailed error messages