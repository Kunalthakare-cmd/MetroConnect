# 🚇 MetroSathi - AI-Powered Last Mile Metro Companion

A modern mobile-first web application for Pune Metro users to find the best routes, track environmental impact, and navigate Pune seamlessly.

## ✨ Features

- 🎯 **Intelligent Route Finding** - AI-powered route recommendations
- 🌱 **Environmental Impact Tracking** - Track CO₂ saved and eco-friendly trips
- 🚇 **Metro Integration** - Real-time metro station information
- 📊 **User Dashboard** - Ride history, stats, and achievements
- 🔐 **Secure Authentication** - Email OTP and password-based login
- 📱 **Mobile-First Design** - Responsive 390px mobile layout
- 🎨 **Modern UI** - Pune Metro themed design with smooth animations
- 🌐 **Bilingual Support** - English and Marathi

## 📋 Project Structure

```
Passenger_app/
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom hooks (Auth context)
│   │   ├── utils/           # API and storage utilities
│   │   ├── assets/          # Images and static files
│   │   ├── App.jsx          # Main app component with routing
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── package.json         # Dependencies
│   ├── vite.config.js       # Vite configuration
│   ├── tailwind.config.js   # Tailwind CSS configuration
│   └── index.html           # HTML template
│
└── backend/                  # Flask backend
    ├── routes/              # API route handlers
    │   ├── auth.py         # Authentication endpoints
    │   ├── user.py         # User management endpoints
    │   └── routes.py       # Route search and booking
    ├── utils/              # Utility functions
    │   └── helpers.py      # Email, JWT, password hashing
    ├── app.py              # Flask application
    ├── requirements.txt    # Python dependencies
    ├── .env.example        # Environment variables template
    └── README.md           # Backend documentation
```

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm/yarn
- Python 3.8+
- MongoDB (local or Atlas)
- Git

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env file (if needed)
# Update API_URL in vite.config.js if needed

# Start development server
npm run dev

# Build for production
npm run build
```

Frontend runs on `http://localhost:5173`

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file with your configuration
cp .env.example .env

# Configure your environment variables:
# - MongoDB URI
# - Email credentials (Gmail SMTP)
# - JWT secret key

# Start Flask server
python app.py

# Or with gunicorn (production)
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

Backend runs on `http://localhost:5000`

### MongoDB Setup

For local development:

```bash
# Download and install MongoDB from: https://www.mongodb.com/try/download/community

# Start MongoDB service (Windows)
mongod

# Or on Mac/Linux
brew services start mongodb-community

# Create database and collections
# Connect to MongoDB shell and run:
# use metrosathi
# db.createCollection("users")
# db.createCollection("otps")
# db.createCollection("rides")
```

Or use MongoDB Atlas (Cloud):
- Sign up at https://www.mongodb.com/cloud/atlas
- Create a cluster and get your connection URI
- Update `MONGO_URI` in `.env`

## 🔐 Environment Variables

Create `.env` file in backend directory:

```bash
# Flask Configuration
FLASK_APP=app.py
FLASK_ENV=development

# MongoDB
MONGO_URI=mongodb://localhost:27017/metrosathi

# Email Configuration (Gmail)
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password

# Generate app-specific password:
# 1. Go to https://myaccount.google.com/apppasswords
# 2. Select Mail and Windows Computer
# 3. Use the generated password

# JWT
JWT_SECRET_KEY=your-secret-key-change-this-in-production

# API
API_PORT=5000
FRONTEND_URL=http://localhost:5173
```

## 📱 App Screens & Features

### 1️⃣ Splash / Welcome Screen
- MetroSathi branding
- Pune Metro themed design
- Register and Login buttons

### 2️⃣ Registration Screen
- Full Name, Email, Mobile
- Password with strength indicator
- Residential Area selection (with location storage)
- Language preference (English/Marathi)
- Location permission checkbox

### 3️⃣ OTP Verification
- 6-digit OTP input
- 30-second timer with resend
- Beautiful metro-themed layout

### 4️⃣ Login Screen
- Email/Password login
- OTP-based login alternative
- Bilingual support

### 5️⃣ Home Screen (Main)
- Personalized greeting
- Route search functionality
- Quick shortcuts (Nearest Metro, Fastest, Cheapest, Eco-Friendly)
- Route cards with:
  - Mode breakdown (Walk → Bus → Metro → Walk)
  - Time, cost, and CO₂ saved
  - Smart badges

### 6️⃣ My Rides Page
- Ride history
- Route details
- Time, cost, and impact stats

### 7️⃣ Impact Page
- CO₂ saved tracking
- Monthly impact chart
- Achievements/badges
- Eco-friendly tips

### 8️⃣ Profile Page
- User information
- Statistics
- Settings
- Logout button

### 9️⃣ Footer Navigation
- 4 tabs: Home, My Rides, Impact, Profile
- Modern mobile navigation

## 🎨 Design System

### Colors
- **Primary**: #6A1B9A (Metro Purple)
- **Secondary**: #F57C00 (Metro Orange)
- **Background**: #F5F5F5 (Light Grey)
- **Cards**: White with soft shadows

### Typography
- **Font**: Poppins (headings), Inter (body)
- **Responsive**: Mobile-first (390px base width)

### Components
- Rounded cards (border-radius: 16px)
- Soft shadows
- Gradient buttons (Purple → Orange)
- Smooth transitions
- Animated icons from Lucide React

## 🔌 API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/send-otp` - Send OTP email
- `POST /api/verify-otp` - Verify OTP and create session
- `POST /api/login` - Email/password login

### User
- `GET /api/user` - Get user profile
- `PUT /api/user` - Update user profile
- `GET /api/user/rides` - Get ride history
- `GET /api/user/stats` - Get user statistics

### Routes
- `POST /api/route-search` - Search routes
- `POST /api/route-book` - Book a route
- `GET /api/nearest-metro` - Find nearest metro

## 📊 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  mobile: String,
  password_hash: String,
  residential_area: String,
  latitude: Number,
  longitude: Number,
  preferred_language: String,
  location_permission: Boolean,
  is_verified: Boolean,
  created_at: DateTime,
  updated_at: DateTime
}
```

### OTPs Collection
```javascript
{
  _id: ObjectId,
  email: String,
  otp: String,
  expires_at: DateTime,
  created_at: DateTime
}
```

### Rides Collection
```javascript
{
  _id: ObjectId,
  user_id: ObjectId,
  origin: String,
  destination: String,
  route_id: Number,
  status: String,
  co2_saved: Number,
  distance: Number,
  money_saved: Number,
  created_at: DateTime,
  updated_at: DateTime
}
```

## 🧪 Testing

### Frontend
```bash
# In frontend directory
npm run dev          # Development server with HMR
npm run build        # Production build
npm run preview      # Preview production build
```

### Backend
```bash
# Test API endpoints using Postman or curl
curl -X GET http://localhost:5000/api/health
```

## 🚢 Deployment

### Frontend (Vercel/Netlify)
```bash
# Build optimized frontend
cd frontend
npm run build

# Deploy dist folder
# Connect to Vercel/Netlify for continuous deployment
```

### Backend (Heroku/Railway/Render)
```bash
# Create Procfile
echo "web: gunicorn -w 4 -b 0.0.0.0:\$PORT app:app" > Procfile

# Deploy to Heroku
heroku create metrosathi-api
git push heroku main

# Or use Railway/Render CLI
```

## 🔐 Security Features

- Bcrypt password hashing
- JWT token authentication
- OTP-based email verification
- CORS enabled
- SQL injection prevention (using PyMongo)
- Rate limiting (recommended to add)

## 🛠️ Future Enhancements

- [ ] Real-time GPS tracking
- [ ] Google Maps API integration
- [ ] Push notifications
- [ ] Real metro API integration
- [ ] Payment gateway (Razorpay/PayPal)
- [ ] Carbon credit system
- [ ] Social sharing
- [ ] Advanced analytics
- [ ] Accessibility improvements

## 📚 Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React Icons

### Backend
- Flask
- Flask-PyMongo
- Flask-Mail
- PyJWT
- Bcrypt

### Database
- MongoDB

### Deployment
- Vercel/Netlify (Frontend)
- Heroku/Railway (Backend)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Authors

Built with ❤️ for Pune Metro users

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Email: support@metrosathi.com

## 🎉 Acknowledgments

- Pune Metro Corporation
- Lucide React Icons
- Tailwind CSS Community
- Flask Community

---

**Made for Pune** 🚇❤️

Happy commuting! 🚀
