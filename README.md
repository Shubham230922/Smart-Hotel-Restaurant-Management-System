# 🍽️ LuxeDine - Smart Hotel & Restaurant Management System

A full-stack premium hotel & restaurant management system built with the MERN stack.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally on port 27017)
- npm

### 1. Install Dependencies
```bash
# Backend
cd backend && npm install

# Frontend
cd frontend && npm install
```

### 2. Seed Database
```bash
# Run SEED_DATABASE.bat or:
cd backend && node seed.js
```

### 3. Start Application
```bash
# Run START.bat or open two terminals:

# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm start
```

### 4. Access
- **Website**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin
- **API**: http://localhost:5000/api

## 🔑 Demo Credentials
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hotel.com | admin123 |
| Customer | customer@hotel.com | customer123 |
| Staff | staff@hotel.com | staff123 |

## 📁 Project Structure
```
├── backend/
│   ├── src/
│   │   ├── models/       # MongoDB schemas
│   │   ├── routes/       # API routes
│   │   ├── middleware/   # Auth & upload
│   │   ├── utils/        # Helpers
│   │   └── server.js
│   ├── .env
│   └── seed.js
│
└── frontend/
    └── src/
        ├── components/
        │   ├── common/   # Navbar, Footer, DishCard, CartDrawer
        │   ├── home/     # Hero, Stats, PopularDishes, etc.
        │   └── admin/    # AdminLayout
        ├── pages/
        │   ├── admin/    # Dashboard, Dishes, Orders, etc.
        │   └── ...       # Home, Menu, Reservation, etc.
        ├── context/      # Auth & Cart context
        └── utils/        # API client
```

## ✨ Features
- 🏠 Premium dark luxury homepage with hero slider
- 🍽️ Full menu with categories, search & filters
- 📅 Table reservation system with step-by-step flow
- 🛒 Cart & ordering with QR table scanning
- 🧾 Bill generation with GST calculation
- ⭐ Customer feedback & reviews
- 👤 User profiles with order history
- 📊 Admin dashboard with charts (Recharts)
- 🍳 Dish management (CRUD)
- 📦 Order management with status updates
- 💳 Payment status tracking
- 👥 Staff management with attendance
- 🎫 Offers & coupon system
- 📱 QR code generation per table
- 📈 Excel report downloads
- 🔔 Notification system
- 🌙 Dark luxury theme throughout
