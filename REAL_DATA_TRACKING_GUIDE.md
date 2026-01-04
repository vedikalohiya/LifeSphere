# ✅ REAL DATA TRACKING SYSTEM - LifeSphere

## 🎯 Overview
Your LifeSphere app now tracks **REAL user data** with automatic streak calculation and daily check-ins!

## 🔥 How Streaks Work

### Daily Check-In System
- **Streaks are maintained by logging data EVERY DAY**
- If you skip a day, your streak **resets to 0**
- You must complete BOTH habits AND wellness to get full check-in

### What Counts as a Check-In?
1. **Habits Section**: Log sleep, water, screen time, steps, exercise
2. **Wellness Section**: Log mood, stress, anxiety, energy levels

## 📊 Features Added

### 1. Daily Tracker Component (`DailyTracker.tsx`)
- Shows your current streak in real-time
- Color-coded status:
  - **Green**: Checked in today ✅
  - **Yellow**: Need to check in (streak at risk) ⚠️
  - **Red**: Streak broken ❌
- Displays last check-in date
- Shows requirements to maintain streak

### 2. Habits Page (Updated)
**What Users Fill In:**
- **Sleep Hours**: Slider 0-12 hours (how much you slept last night)
- **Water Intake**: Slider 0-15 glasses (today's water consumption)
- **Screen Time**: Slider 0-16 hours (total screen usage today)
- **Steps**: Slider 0-20,000 steps (from phone/watch or estimate)
- **Exercise**: Slider 0-120 minutes (workout duration)
- **Activity Notes**: Optional field for details

**Features:**
- ✅ Save button to log daily data
- ✅ Automatic goal checking with celebrations
- ✅ Weekly chart showing last 7 days progress
- ✅ Updates existing log if you log multiple times same day
- ✅ Color-coded progress (green = goal met, orange = partial, red = missed)

### 3. Wellness Page (New - `WellnessPageReal.tsx`)
**What Users Fill In:**
- **Mood**: 1-10 scale with emoji feedback (😢 to 😄)
- **Stress Level**: 1-10 scale (1 = relaxed, 10 = very stressed)
- **Anxiety Level**: 1-10 scale (1 = calm, 10 = very anxious)
- **Energy Level**: 1-10 scale (1 = exhausted, 10 = energized)
- **Personal Notes**: Free text for journaling thoughts/feelings

**Features:**
- ✅ Real-time mood emoji updates
- ✅ Color-coded stress indicators
- ✅ Weekly mood/stress/energy chart
- ✅ Crisis resources displayed
- ✅ Encouraging feedback based on mood

### 4. Backend Streak System (`routes/streak.py`)
**API Endpoints:**
- `GET /api/streak/status` - Get current streak, last check-in, total check-ins
- `POST /api/streak/checkin` - Record daily check-in (auto-called when logging data)

**How It Calculates Streaks:**
1. Checks if you logged today
2. Counts consecutive days backward from today
3. Breaks if any day is missing
4. Returns current streak count

**Database Collections:**
- `check_ins`: Stores daily check-in records with dates
- `habit_logs`: Stores actual habit data (sleep, water, etc.)
- `wellness_logs`: Stores mood and mental health data

### 5. Updated Habits Backend (`routes/habits.py`)
**API Endpoints:**
- `POST /api/habits/log` - Save today's habits (creates or updates)
- `GET /api/habits/logs/today` - Get today's logged data
- `GET /api/habits/week` - Get last 7 days data for charts
- `GET /api/habits/goals` - Get user's personal goals

**Data Stored:**
```json
{
  "user_id": "user123",
  "date": "2026-01-04T00:00:00",
  "sleep": 7.5,
  "water": 8,
  "screenTime": 3.5,
  "steps": 8500,
  "exercise": 45,
  "activity": 30,
  "timestamp": "2026-01-04T14:30:00"
}
```

### 6. Updated Wellness Backend (`routes/wellness.py`)
**API Endpoints:**
- `POST /api/wellness/log` - Save today's wellness check
- `GET /api/wellness/logs/today` - Get today's wellness data
- `GET /api/wellness/week` - Get last 7 days for mood charts

**Data Stored:**
```json
{
  "user_id": "user123",
  "date": "2026-01-04T00:00:00",
  "mood": 8,
  "stress": 4,
  "anxiety": 3,
  "energy": 7,
  "notes": "Felt productive today!",
  "timestamp": "2026-01-04T14:30:00"
}
```

## 🎮 How Users Interact

### Daily Routine:
1. **Login** to LifeSphere
2. **See Streak Status** at top of habits/wellness pages
3. **Fill in REAL data** using sliders and inputs
4. **Click Save** to log data
5. **Get instant feedback** (achievements, goal celebrations)
6. **View charts** showing weekly progress
7. **Maintain streak** by logging every day!

### Example User Flow:

**Day 1 (Monday):**
- User logs: 7hrs sleep, 8 glasses water, 10,000 steps
- User logs mood: 😊 (8/10), Stress: Low (3/10)
- Streak: 1 day ✅

**Day 2 (Tuesday):**
- User logs habits and wellness again
- Streak: 2 days ✅

**Day 3 (Wednesday):**
- User forgets to log
- Streak: **BROKEN** ❌ (resets to 0)

**Day 4 (Thursday):**
- User logs again
- Streak: 1 day (starts fresh) ✅

## 🎨 Visual Feedback

### Streak Status Colors:
- **🟢 Green**: Checked in today, streak active
- **🟡 Yellow**: Haven't checked in yet (1 day since last)
- **🔴 Red**: Streak broken (2+ days missed)
- **🔵 Blue**: New user, start your journey

### Goal Achievements:
- 🌙 Sleep goal met
- 💧 Hydration goal met
- 📱 Screen time goal met
- 👣 Steps goal met
- 💪 Exercise goal met
- 🏆 Perfect day (all goals!)

## 📈 Data Visualization

### Weekly Charts Show:
**Habits Chart (Line Chart):**
- Blue line: Sleep hours
- Green line: Water glasses
- Purple line: Activity minutes

**Wellness Chart (Area Chart):**
- Yellow area: Mood levels
- Red area: Stress levels
- Green area: Energy levels

## 🔒 Privacy & Security
- All data stored with **user authentication** (JWT tokens)
- Data is **per-user** - only you see your logs
- **MongoDB database** - persistent storage
- **No fake data** - everything you enter is YOUR real information

## 💾 Database Structure

**Collections Created:**
1. `users` - User accounts
2. `habit_logs` - Daily habit entries
3. `wellness_logs` - Daily wellness entries
4. `check_ins` - Streak tracking records
5. `habit_goals` - User's personal goals (optional)

## ⚡ Quick Start

### To Use the System:
1. Navigate to **Habits** page
2. Slide the controls to match YOUR real data from today
3. Click **"Save Today's Habits"**
4. Navigate to **Wellness** page
5. Rate how you're REALLY feeling
6. Click **"Save Today's Wellness"**
7. Check your streak status at the top!

### To Break/Maintain Streak:
- **Maintain**: Log data every single day
- **Break**: Skip any day
- **Recover**: Start logging again to begin new streak

## 🎯 Key Differences from Before

### BEFORE (Demo Mode):
- ❌ Fake data pre-filled
- ❌ No real saving
- ❌ No streak tracking
- ❌ Same data for everyone

### NOW (Real Tracking):
- ✅ Empty forms - YOU fill real data
- ✅ Saves to MongoDB
- ✅ Automatic streak calculation
- ✅ Personal data per user
- ✅ Historical charts from YOUR logs
- ✅ Streaks break if you miss days

## 📱 Mobile Ready
- Touch-friendly sliders
- Responsive design
- Works on phones/tablets
- Same features everywhere

## 🚀 What's Next?
Users can now:
1. Track **actual daily habits**
2. Log **real mood/wellness**
3. Build **consecutive day streaks**
4. View **personalized progress charts**
5. Get **real-time feedback**
6. Maintain **accountability** through streak system

---

**The app is now a TRUE habit tracker - your streak depends on YOUR daily commitment! 💪**
