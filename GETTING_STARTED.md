# 🚀 Quick Start Guide - LifeSphere

## Get Up and Running in 5 Minutes!

---

## ⚡ Prerequisites Check

Before starting, ensure you have:
- ✅ **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- ✅ **Python** (3.9 or higher) - [Download](https://www.python.org/)
- ✅ **MongoDB** - [Download](https://www.mongodb.com/try/download/community) OR use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free cloud)

---

## 🎯 Option 1: Automatic Setup (Recommended for Windows)

### Step 1: Run Installation Script
```powershell
.\install.bat
```

This will automatically:
- Check Node.js and Python installation
- Install all frontend dependencies
- Install all backend dependencies

### Step 2: Start MongoDB
```powershell
# If installed locally, MongoDB should auto-start
# Check if running: mongosh
```

### Step 3: Start Backend (New Terminal)
```powershell
cd backend
python main.py
```

### Step 4: Start Frontend (New Terminal)
```powershell
npm run dev
```

### Step 5: Open Browser
Navigate to: **http://localhost:3000**

---

## 🛠 Option 2: Manual Setup

### Step 1: Install Frontend Dependencies
```powershell
npm install
```

### Step 2: Install Backend Dependencies
```powershell
cd backend
pip install -r requirements.txt
cd ..
```

### Step 3: Configure Environment

**Create `.env.local` in root:**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

**Backend `.env` already exists in `backend/.env`**

### Step 4: Start MongoDB

**Local MongoDB:**
```powershell
# Should auto-start after installation
# Verify: mongosh
```

**MongoDB Atlas (Cloud):**
1. Create free cluster at https://www.mongodb.com/cloud/atlas
2. Get connection string
3. Update `backend/.env` with your connection string

### Step 5: Run Backend
```powershell
cd backend
python main.py
```

You should see:
```
INFO:     Started server process
INFO:     Uvicorn running on http://0.0.0.0:8000
Connected to MongoDB
```

### Step 6: Run Frontend (New Terminal)
```powershell
npm run dev
```

You should see:
```
- ready started server on 0.0.0.0:3000, url: http://localhost:3000
```

---

## ✅ Verify Installation

### Check Backend
Open: **http://localhost:8000**

You should see:
```json
{
  "message": "Welcome to LifeSphere API",
  "version": "1.0.0",
  "docs": "/docs"
}
```

### Check API Docs
Open: **http://localhost:8000/docs**

You should see Swagger UI with all API endpoints.

### Check Frontend
Open: **http://localhost:3000**

You should see the LifeSphere landing page.

---

## 🎮 First Time Usage

### 1. Create Account
1. Click "Get Started" or "Sign Up"
2. Fill in your details
3. Click "Create Account"

### 2. Explore Dashboard
After signup, you'll see:
- 📊 Dashboard overview
- 💚 Life balance score
- 🎯 Today's habits
- 🤖 AI insights

### 3. Log Your First Habit
1. Click "Lifestyle" in sidebar
2. Adjust sliders for sleep, water, screen time
3. Add physical activity
4. Click "Save Today's Log"

### 4. Check Your Mood
1. Click "Wellness" in sidebar
2. Select your mood emoji
3. Rate stress level
4. Write journal entry (optional)
5. Click "Save Wellness Check"

### 5. Join Community
1. Click "Community" in sidebar
2. Choose a room (Daily Life, Stress, etc.)
3. Write a post
4. Click "Post"

### 6. View Insights
1. Click "Insights" in sidebar
2. See your balance score
3. View charts and patterns
4. Read AI-generated insights

---

## 🐛 Troubleshooting

### Problem: "Port 3000 already in use"
**Solution:**
```powershell
# Use different port
npm run dev -- -p 3001
```

### Problem: "Port 8000 already in use"
**Solution:**
```powershell
# Edit backend/main.py, change port:
# uvicorn.run(app, host="0.0.0.0", port=8001)
```

### Problem: "Cannot connect to MongoDB"
**Solution:**
```powershell
# Check if MongoDB is running
mongosh

# If not running, start MongoDB service
# Windows: Services > MongoDB > Start
```

### Problem: "Module not found"
**Solution:**
```powershell
# Frontend
npm install

# Backend
cd backend
pip install -r requirements.txt
```

### Problem: "CORS error"
**Solution:**
Check that `NEXT_PUBLIC_API_URL` in `.env.local` matches your backend URL.

---

## 📱 Test the Features

### ✅ Test Checklist

1. **Authentication**
   - [ ] Sign up new account
   - [ ] Log out
   - [ ] Log in again

2. **Habits**
   - [ ] Log sleep hours
   - [ ] Log water intake
   - [ ] Log screen time
   - [ ] Add physical activity
   - [ ] Adjust goals

3. **Wellness**
   - [ ] Select mood
   - [ ] Rate stress
   - [ ] Write journal entry
   - [ ] View mood trends

4. **Community**
   - [ ] Create post in different rooms
   - [ ] Upvote a post
   - [ ] Post anonymously

5. **Insights**
   - [ ] View balance score
   - [ ] Check charts
   - [ ] Read AI insights

---

## 🎨 Sample Data

For testing, try logging:

### Sample Habit Data
```
Sleep: 7.5 hours
Water: 8 glasses
Screen Time: 3 hours
Activity: "30 min morning walk"
```

### Sample Mood Data
```
Mood: Good 😊
Stress: 4/10
Journal: "Had a productive day. Feeling grateful for small wins."
```

### Sample Community Post
```
Room: Motivation
Content: "Starting a new habit of morning meditation. Any tips?"
Anonymous: Yes
```

---

## 🚀 Performance Tips

### For Faster Loading
1. Keep both servers running
2. Don't restart unnecessarily
3. Use browser caching

### For Better Development
1. Use two terminal windows
2. Keep MongoDB running in background
3. Enable hot reload (auto-enabled)

---

## 📚 Next Steps

### Learn More
- 📖 Read [README.md](README.md) for full documentation
- 🏗 Check [ARCHITECTURE.md](ARCHITECTURE.md) for system design
- 🔌 Review [API_DOCS.md](API_DOCS.md) for API reference
- ✅ See [CHECKLIST.md](CHECKLIST.md) for development tasks

### Customize
1. Change colors in `tailwind.config.js`
2. Modify AI algorithms in `backend/ai_engine.py`
3. Add new pages in `app/dashboard/`
4. Create new API routes in `backend/routes/`

### Deploy
1. Deploy frontend to Vercel
2. Deploy backend to Railway/Render
3. Use MongoDB Atlas for database
4. Update environment variables

---

## 💡 Tips for Success

### 1. Keep Both Servers Running
Always run backend first, then frontend.

### 2. Check Console for Errors
- Frontend: Browser DevTools Console
- Backend: Terminal where `main.py` runs

### 3. Use API Docs
Test API endpoints at http://localhost:8000/docs

### 4. Monitor MongoDB
Use MongoDB Compass to view data

### 5. Hot Reload
Code changes auto-reload (no restart needed)

---

## 🎯 Your First Session Goal

**Complete all 5 modules in order:**
1. ✅ Sign up & login
2. ✅ Log today's habits
3. ✅ Check your mood
4. ✅ Post in community
5. ✅ View your insights

**Time needed:** ~10 minutes

---

## 🆘 Need Help?

### Resources
1. **Setup Issues**: Check [SETUP.md](SETUP.md)
2. **API Questions**: See [API_DOCS.md](API_DOCS.md)
3. **Architecture**: Read [ARCHITECTURE.md](ARCHITECTURE.md)
4. **Features**: Review [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

### Common Questions

**Q: Do I need to create a database?**
A: No, MongoDB will create it automatically.

**Q: Where is my data stored?**
A: In MongoDB database named "lifesphere".

**Q: Can I use cloud MongoDB?**
A: Yes! Use MongoDB Atlas (free tier).

**Q: Is the AI real?**
A: Yes! Pattern detection and insights are actual ML algorithms.

**Q: Can I customize the UI?**
A: Absolutely! Edit Tailwind config and component files.

---

## 🎉 Success Indicators

You'll know it's working when:
- ✅ No errors in terminals
- ✅ Landing page loads at localhost:3000
- ✅ API docs show at localhost:8000/docs
- ✅ You can sign up and login
- ✅ Data persists in MongoDB
- ✅ Charts render on insights page

---

## 🚀 Ready to Begin?

1. **Open 2 terminals**
2. **Start backend:** `cd backend && python main.py`
3. **Start frontend:** `npm run dev`
4. **Open browser:** http://localhost:3000
5. **Create account & explore!**

---

**Happy exploring! Your journey to balanced living starts now! 🌟**

Built with ❤️ using ethical AI and modern web technologies.
