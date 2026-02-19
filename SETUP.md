# 🚀 MetroSathi Complete Setup Guide

This guide walks you through setting up MetroSathi locally on your machine.

## 📋 Prerequisites

Before you start, ensure you have:

### Required
- **Git** - https://git-scm.com/
- **Node.js 16+** - https://nodejs.org/ (includes npm)
- **Python 3.8+** - https://www.python.org/
- **MongoDB** - https://www.mongodb.com/try/download/community OR MongoDB Atlas (free cloud)

### Verify Installation
Open terminal/cmd and run:
```bash
git --version        # Should show version
node --version       # Should show v16.x or higher
npm --version        # Should show 8.x or higher
python --version     # Should show 3.8+
```

## 🗂️ Project Setup

### Step 1: Clone/Extract Repository

```bash
# Extract the zip file or clone
# You should have this structure:
# Passenger_app/
#   ├── frontend/
#   ├── backend/
#   └── README.md

cd Passenger_app
```

## 🗄️ Database Setup

### Option A: Local MongoDB (Recommended for Development)

**Windows:**
1. Download MongoDB Community from: https://www.mongodb.com/try/download/community
2. Select your Windows version and download
3. Run the installer and follow the installation wizard
4. MongoDB will install as a Windows Service and start automatically

**Mac:**
```bash
# Install using Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
# Import the GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
```

**Verify MongoDB is running:**
```bash
# Open MongoDB shell
mongosh

# You should see a shell prompt
# Type 'exit' to quit
```

### Option B: MongoDB Atlas (Cloud - No Installation)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a new cluster (free tier available)
4. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/metrosathi`)
5. You'll use this in `.env` file (Step 3)

## 🔧 Backend Setup

### Step 1: Navigate to Backend

```bash
cd backend
```

### Step 2: Create Virtual Environment

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**Mac/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

You should see `(venv)` in your terminal prompt, indicating the virtual environment is active.

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

This installs:
- Flask (Web framework)
- Flask-PyMongo (MongoDB integration)
- Flask-Mail (Email sending)
- PyJWT (Token authentication)
- Bcrypt (Password hashing)
- And more...

### Step 4: Setup Environment Variables

```bash
# Copy the example file to .env
# Windows:
copy .env.example .env

# Mac/Linux:
cp .env.example .env
```

### Step 5: Configure .env File

Open `.env` in your text editor and update:

```bash
# Flask Configuration
FLASK_APP=app.py
FLASK_ENV=development

# MongoDB - Choose one:
# Local MongoDB:
MONGO_URI=mongodb://localhost:27017/metrosathi

# OR MongoDB Atlas (replace with your credentials):
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/metrosathi

# Email Configuration (Gmail)
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-specific-password

# JWT (Generate a random secret)
JWT_SECRET_KEY=your-random-secret-key-here

# API
API_PORT=5000
FRONTEND_URL=http://localhost:5173
```

#### Gmail Setup for Email Sending:

1. Go to https://myaccount.google.com/
2. Click "Security" in the left menu
3. Enable "2-Step Verification" (if not already enabled)
4. Go to https://myaccount.google.com/apppasswords
5. Select "Mail" and "Windows Computer" (or your OS)
6. Click "Generate"
7. Copy the generated password
8. Paste it in `.env` MAIL_PASSWORD

**⚠️ IMPORTANT:** Use the generated app password, NOT your Gmail password!

### Step 6: Test Backend API

```bash
# Start the Flask server
python app.py
```

You should see output like:
```
WARNING in app.run_simple ...
 * Running on http://127.0.0.1:5000
```

**Test the API:**
- Open browser: http://localhost:5000/api/health
- You should see: `{"status":"healthy","message":"MetroSathi API is running"}`

Keep this server running in a separate terminal. Press `Ctrl+C` to stop.

## 💻 Frontend Setup

### Step 1: Open New Terminal/Command Prompt

Keep the backend running in the previous terminal. Open a new one and navigate to the frontend folder:

```bash
cd Passenger_app
cd frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all React, Vite, and Tailwind CSS dependencies (~500MB).

### Step 3: Start Development Server

```bash
npm run dev
```

You should see:
```
  VITE v5.0.0  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Step 4: Open in Browser

Open http://localhost:5173 in your web browser.

You should see the MetroSathi Splash Screen! 🚇

## ✅ Verification Checklist

- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:5173
- [ ] MongoDB running (mongosh shows shell prompt)
- [ ] `.env` file properly configured
- [ ] Can see splash screen in browser
- [ ] No error messages in terminals

## 🧪 Testing the App

### 1. Test Registration

1. Click "नवीन खाते तयार करा" (Register)
2. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Mobile: 9999999999
   - Password: Test@123
   - Select residential area
   - Allow location access
3. Click Register
4. Check backend terminal and email (you should receive OTP)

### 2. Test OTP Verification

1. Check your email inbox/spam for OTP code
2. Enter the 6-digit code
3. Click Verify
4. You should be redirected to Home page

### 3. Test Route Search

1. On Home page, enter a destination (e.g., "Pune Station")
2. Click search button
3. You should see route options with time, cost, and CO₂ saved

### 4. Navigate the App

- Explore all pages using footer navigation
- Check My Rides, Impact, and Profile pages
- Try logout from Profile page

## 🐛 Troubleshooting

### MongoDB Connection Error

**Problem:** `MongoClient is not available`

**Solution:**
1. Ensure MongoDB is running:
   ```bash
   mongosh  # Should connect successfully
   ```
2. Check `MONGO_URI` in `.env`
3. If using MongoDB Atlas, verify internet connection and credentials

### Email Not Sending

**Problem:** OTP email not received

**Solution:**
1. Check spam/junk folder
2. Verify Gmail app password (from Step 5)
3. Check backend terminal for error messages
4. Ensure 2-Step Verification is enabled on Gmail

### Port Already in Use

**Problem:** `Address already in use` error

**Solution:**
```bash
# Change port in .env for backend
API_PORT=5001

# Or kill the process using the port:
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

### Module Not Found Error

**Problem:** `ModuleNotFoundError: No module named 'flask'`

**Solution:**
1. Ensure virtual environment is activated (should see `(venv)` in prompt)
2. Reinstall requirements:
   ```bash
   pip install -r requirements.txt
   ```

### Page Not Loading

**Problem:** Blank page or 404 error

**Solution:**
1. Ensure frontend is running on http://localhost:5173
2. Check browser console (F12) for errors
3. Clear browser cache: Ctrl+Shift+Delete
4. Try incognito/private window

## 📚 Project Structure Reference

```
Passenger_app/
├── frontend/
│   ├── src/
│   │   ├── pages/           # Page components
│   │   ├── components/      # Reusable components
│   │   ├── hooks/           # useAuth hook
│   │   ├── utils/           # API and storage utilities
│   │   ├── App.jsx          # Routing
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── vite.config.js       # Vite config
│   ├── tailwind.config.js   # Tailwind config
│   ├── package.json         # Dependencies
│   ├── start.bat            # Windows starter
│   └── start.sh             # Mac/Linux starter
│
├── backend/
│   ├── routes/              # API endpoints
│   │   ├── auth.py         # Auth routes
│   │   ├── user.py         # User routes
│   │   └── routes.py       # Route search
│   ├── utils/              # Utilities
│   │   └── helpers.py      # Email, JWT, etc
│   ├── app.py              # Flask app
│   ├── requirements.txt    # Python dependencies
│   ├── .env.example        # Config template
│   ├── start.bat           # Windows starter
│   └── start.sh            # Mac/Linux starter
│
├── README.md               # Main documentation
├── SETUP.md               # This file
└── .gitignore             # Git settings
```

## 🚀 Quick Start Command Cheat Sheet

### Windows

```bash
# Backend
cd backend
start.bat              # Starts backend on port 5000

# Frontend (in new terminal)
cd frontend
start.bat              # Starts frontend on port 5173
```

### Mac/Linux

```bash
# Backend
cd backend
chmod +x start.sh      # Make executable (first time only)
./start.sh             # Starts backend on port 5000

# Frontend (in new terminal)
cd frontend
chmod +x start.sh      # Make executable (first time only)
./start.sh             # Starts frontend on port 5173
```

## 📱 Test Credentials

After setting up, use these for testing:

```
Email: test@example.com
Password: Test@123
OTP: Check your email
```

## 🔐 Important Security Notes

⚠️ **For Development Only:**
- Change `JWT_SECRET_KEY` in production
- Never commit `.env` file
- Use environment-specific configs
- Enable HTTPS in production
- Add rate limiting
- Implement CORS properly

## 📖 Next Steps

1. ✅ Complete basic setup (you are here)
2. 📚 Read [README.md](README.md) for full documentation
3. 🔧 Explore [Backend Docs](backend/README.md)
4. 💡 Customize colors in `tailwind.config.js`
5. 🚀 Deploy to production

## 🆘 Need Help?

1. Check terminal for error messages
2. Review browser console (F12 > Console)
3. Read the main [README.md](README.md)
4. Check [Backend Docs](backend/README.md)
5. Review error logs in both terminals

## 🎉 Success!

You now have MetroSathi running locally! 🎊

**What you can do:**
- ✨ Register and login
- 🗺️ Search metro routes
- 📊 Track your environmental impact
- 🎯 Explore the full UI

## 📝 Common Development Commands

### Frontend
```bash
npm run dev       # Start dev server
npm run build     # Build for production
npm run preview   # Preview production build
```

### Backend
```bash
python app.py                  # Run server
flask shell                    # Interactive shell
python -m pytest              # Run tests (if added)
```

### MongoDB
```bash
mongosh                        # Start shell
use metrosathi                # Select database
db.users.find()              # View users
db.users.deleteMany({})      # Clear users
exit                         # Exit shell
```

## 🎓 Learning Resources

- React: https://react.dev
- Vite: https://vitejs.dev
- Tailwind CSS: https://tailwindcss.com
- Flask: https://flask.palletsprojects.com
- MongoDB: https://docs.mongodb.com

---

**Made with ❤️ for Pune** 🚇

Happy coding! 🚀
