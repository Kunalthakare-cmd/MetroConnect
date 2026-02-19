# 🚀 MetroSathi - Quick Start & Troubleshooting

## ✅ Issues Fixed

### 1. **CSS Not Showing** ✓ FIXED
- **Problem**: Tailwind CSS wasn't being processed
- **Solution**: Added `@tailwind` directives to `src/index.css`
- **Status**: CSS should now display correctly

### 2. **Registration Failing** ✓ FIXED  
- **Problem**: API proxy was misconfigured, breaking API calls
- **Solution**: 
  - Updated Vite proxy configuration
  - Changed API base URL to use relative path `/api`
- **Status**: API calls should now work

---

## 🚀 How to Start (Step by Step)

### IMPORTANT: Start MongoDB First!

#### Windows:
```bash
# Open Command Prompt as Administrator and run:
net start MongoDB

# OR open Services and start MongoDB from there
# OR if mongod isn't installed yet, download from:
# https://www.mongodb.com/try/download/community
```

#### Mac:
```bash
brew services start mongodb-community
```

#### Linux:
```bash
sudo systemctl start mongod
```

**Verify MongoDB is running:**
```bash
mongosh
```
If you see a prompt, MongoDB is working. Type `exit` to quit.

---

## ✅ Step 1: Start Backend Server

Open **Command Prompt/Terminal** in the backend folder and run:

```bash
cd backend
start.bat          # Windows
# OR
./start.sh         # Mac/Linux
```

You should see:
```
✓ Backend: http://localhost:5000
✓ Health Check: http://localhost:5000/api/health
```

**Test if working:** Visit http://localhost:5000/api/health in browser

---

## ✅ Step 2: Start Frontend Server  

Open **new Command Prompt/Terminal** in the frontend folder and run:

```bash
cd frontend
start.bat          # Windows
# OR
./start.sh         # Mac/Linux
```

You should see:
```
✓ Frontend: http://localhost:5173
```

---

## ✅ Step 3: Open in Browser

Visit: **http://localhost:5173**

---

## 🧪 Test Registration

1. Click **"नवीन खाते तयार करा"** (Register)
2. Fill the form:
   - **Name**: Test User
   - **Email**: test@example.com
   - **Mobile**: 9999999999
   - **Password**: Test@123
   - **Select Area**: Viman Nagar
   - **Click Location Permission checkbox**
3. Click **Register button**
4. Check your email for 6-digit OTP (might be in spam)
5. Enter OTP and verify

---

## 🐛 Troubleshooting

### CSS Still Not Showing
**Solution:**
1. Stop frontend (Ctrl+C)
2. Delete `.vite` folder in frontend
3. Delete `node_modules` folder
4. Run: `npm install`
5. Run: `npm run dev`
6. Clear browser cache (Ctrl+Shift+Delete)

### API Calls Failing / Registration Error

**Check these in order:**

#### 1. Is backend running?
```bash
# Open browser and visit:
http://localhost:5000/api/health
```
- If you see `{"status":"healthy"...}` → Backend is OK
- If error → Backend not running or failed

#### 2. Is MongoDB running?
```bash
mongosh
```
- If you see a prompt → MongoDB is OK
- If connection refused → Start MongoDB (see above)

#### 3. Check .env file
```bash
# backend/.env should have:
MONGO_URI=mongodb://localhost:27017/metrosathi
```

#### 4. Check browser console
1. Open browser DevTools: **F12**
2. Click **Console** tab
3. Try registering again
4. Look for any error messages
5. Share the error if stuck

### Port Already in Use

**Problem:** `Address already in use`

**Solution:**
```bash
# Windows - Kill process on port 5000:
netstat -ano | findstr :5000
taskkill /PID <number> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

### MongoDB Not Running

**Problem:** `MongoClient error` or `Connection refused`

**Windows Solution:**
1. Open `services.msc` (Windows+R → services.msc)
2. Find "MongoDB"
3. Right-click → Start
4. Or run as Administrator:
   ```bash
   net start MongoDB
   ```

### Email Not Sending

**Problem:** OTP not received

**Solution:**
1. Check spam/junk folder
2. Verify Gmail app password in `.env`:
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer"
   - Copy the generated password
   - Paste in `.env` as `MAIL_PASSWORD`
3. **Don't use your Gmail password directly!**

### Frontend Shows Blank Page

**Solution:**
1. Check browser console (F12)
2. Clear cache: Ctrl+Shift+Delete
3. Restart frontend:
   ```bash
   npm run dev
   ```
4. Hard refresh browser: Ctrl+Shift+R

---

## 📋 Verification Checklist

After startup, verify:

- [ ] MongoDB is running: `mongosh` connects successfully
- [ ] Backend is running: http://localhost:5000/api/health shows OK
- [ ] Frontend is running: http://localhost:5173 loads without errors
- [ ] CSS is visible (colors, styling appear)
- [ ] Register form appears with fields
- [ ] Can fill registration form
- [ ] Submit works and shows OTP screen

---

## 🎯 Common Issues Quick Fix

| Issue | Quick Fix |
|-------|-----------|
| CSS not showing | Delete `.vite` folder, `npm install`, `npm run dev` |
| Registration fails | Check if MongoDB running, check backend logs |
| API not responding | Restart backend with `python app.py` |
| Port in use | Kill process on port 5000 |
| Email not sent | Check Gmail app password in `.env` |
| Blank page | Clear cache (Ctrl+Shift+Delete) and restart |

---

## 📞 Still Stuck?

1. **Check backend terminal** - Look for error messages
2. **Check frontend terminal** - Look for build errors
3. **Check browser console** - F12 → Console tab
4. **Verify MongoDB** - `mongosh` should connect
5. **Verify .env** - Make sure all required fields are set
6. **Try restarting all services** - Backend, Frontend, MongoDB

---

## 🎉 Success Indicators

When everything works you'll see:

**Backend:**
```
Running on http://127.0.0.1:5000
(Press CTRL+C to quit)
```

**Frontend:**
```
Local: http://localhost:5173/
```

**Browser:** Shows MetroSathi splash screen with colors and styling

---

Made with ❤️ for Pune 🚇
