# 🌐 LifeSphere - Smart Living & Community Platform

![LifeSphere](https://img.shields.io/badge/LifeSphere-Smart%20Living-blue)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-brightgreen)
![AI](https://img.shields.io/badge/AI-Ethical-purple)

> **Your Life Dashboard for balanced living** — Track habits, reflect on mental state, and connect with a supportive community. AI-powered insights without pressure, diagnosis, or exams.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Core Philosophy](#core-philosophy)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running the Project](#running-the-project)
- [API Documentation](#api-documentation)
- [Ethical AI Guidelines](#ethical-ai-guidelines)
- [Contributing](#contributing)

---

## 🎯 Overview

**LifeSphere** is a web-based smart lifestyle platform that helps users:

- ✅ Understand their daily habits
- 🧠 Reflect on their mental state
- 🤝 Connect with a safe, supportive community
- 🤖 Get AI-powered insights — without pressure, diagnosis, or exams

**Think of it as a Life Dashboard, not a productivity tool.**

---

## 💡 Core Philosophy

LifeSphere is built on **4 strong principles**:

| Principle | Meaning |
|-----------|---------|
| **Useful** | Solves daily-life problems |
| **Ethical** | No medical diagnosis, no addiction |
| **Balanced** | Mind + habits + people |
| **Human-first AI** | AI assists, not controls |

---

## 🧩 Features

### 1️⃣ Smart Lifestyle Module 🏡

Track simple habits:
- 😴 Sleep hours
- 💧 Water intake
- 📱 Screen time (manual)
- 🏃 Physical activity

**AI does:**
- Detects patterns: "Less sleep → low mood"
- Gives soft suggestions: "Try reducing screen time 30 min before sleep"

📌 **No strict rules. No punishment.**

---

### 2️⃣ Mental Wellness Module 🧠 (ETHICAL)

Features:
- 😊 Daily mood check (emoji / scale)
- 📝 Guided journaling prompts
- 🧘 Stress reflection questions

**AI Role:**
- Summarizes user reflections
- Detects emotional trends
- Offers grounding techniques

⚠️ **No therapy. No diagnosis.**

---

### 3️⃣ Community Module 🧑‍🤝‍🧑

Community Design:
- 🔒 Anonymous or pseudo-identity
- 💬 Topic-based rooms:
  - Stress
  - Daily life
  - Hobbies
  - Motivation
- 👍 Upvote / support reactions

**AI Safety:**
- 🛡️ Toxicity detection
- 🚫 Auto-flag harmful content
- ✨ Positive language nudges

---

### 4️⃣ Insights & Dashboard 📊

**User Sees:**
- 📈 Weekly Life Balance Score
- 🔗 Mood vs Habit correlations
- 💬 Community engagement summary

**Visuals:**
- 📊 Charts (sleep vs mood)
- ⭕ Progress rings
- 📉 Gentle trends, not rankings

---

### 5️⃣ AI Insight Engine 🤖

**Behind the scenes:**
- Rule-based + ML logic
- Pattern recognition
- Natural language summarization

**Example:**
> "Your mood improved on days with better sleep and journaling."

---

## 🛠 Tech Stack

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icons

### Backend
- **FastAPI** - Python web framework
- **Motor** - Async MongoDB driver
- **Pydantic** - Data validation
- **JWT** - Authentication
- **Scikit-learn** - ML for patterns

### Database
- **MongoDB** - NoSQL database

### AI/ML
- **NumPy** - Numerical computing
- **Pandas** - Data analysis
- **Scikit-learn** - Pattern detection

---

## 📁 Project Structure

```
LifeSphere/
├── app/                        # Next.js frontend
│   ├── dashboard/             # Dashboard pages
│   │   ├── habits/           # Habit tracker
│   │   ├── wellness/         # Mental wellness
│   │   ├── community/        # Community forum
│   │   ├── insights/         # Analytics
│   │   └── settings/         # User settings
│   ├── login/                # Login page
│   ├── signup/               # Signup page
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Landing page
│   └── globals.css           # Global styles
├── backend/                   # FastAPI backend
│   ├── routes/               # API routes
│   │   ├── auth.py          # Authentication
│   │   ├── habits.py        # Habits API
│   │   ├── wellness.py      # Wellness API
│   │   ├── community.py     # Community API
│   │   └── insights.py      # Insights API
│   ├── ai_engine.py          # AI insight engine
│   ├── database.py           # MongoDB connection
│   ├── models.py             # Pydantic models
│   ├── db_utils.py           # Database utilities
│   ├── main.py               # FastAPI app
│   ├── requirements.txt      # Python dependencies
│   └── .env                  # Environment variables
├── package.json              # Node dependencies
├── tsconfig.json             # TypeScript config
├── tailwind.config.js        # Tailwind config
├── next.config.js            # Next.js config
└── README.md                 # This file
```

---

## 🚀 Installation

### Prerequisites

- **Node.js** (v18+)
- **Python** (3.9+)
- **MongoDB** (local or cloud)

### Step 1: Clone the Repository

```bash
cd d:\WebDev\LifeSphere
```

### Step 2: Install Frontend Dependencies

```bash
npm install
```

### Step 3: Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### Step 4: Setup Environment Variables

**Frontend** (`.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

**Backend** (`backend/.env`):
```env
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=lifesphere
SECRET_KEY=your-secret-key-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Step 5: Setup MongoDB

Make sure MongoDB is running locally or update the `MONGODB_URL` with your connection string.

---

## ▶️ Running the Project

### Start Backend (Terminal 1)

```bash
cd backend
python main.py
```

Backend will run on: `http://localhost:8000`

API Docs available at: `http://localhost:8000/docs`

### Start Frontend (Terminal 2)

```bash
npm run dev
```

Frontend will run on: `http://localhost:3000`

---

## 📚 API Documentation

### Authentication

**POST** `/api/auth/signup`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**POST** `/api/auth/login`
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Habits

**POST** `/api/habits/log`
```json
{
  "user_id": "user123",
  "sleep_hours": 7.5,
  "water_glasses": 8,
  "screen_time_hours": 3,
  "physical_activity": "30 min walk"
}
```

**GET** `/api/habits/logs/{user_id}?days=7`

### Wellness

**POST** `/api/wellness/mood`
```json
{
  "user_id": "user123",
  "mood": "good",
  "stress_level": 4,
  "journal_entry": "Had a productive day..."
}
```

**GET** `/api/wellness/mood/{user_id}?days=7`

### Community

**POST** `/api/community/post`
```json
{
  "user_id": "user123",
  "author": "Anonymous",
  "content": "Looking for motivation today!",
  "room": "motivation",
  "is_anonymous": true
}
```

**GET** `/api/community/posts/{room}`

### Insights

**GET** `/api/insights/balance-score/{user_id}`

**GET** `/api/insights/patterns/{user_id}`

**GET** `/api/insights/weekly-summary/{user_id}`

---

## 🤖 Ethical AI Guidelines

### What We DO ✅

- Detect helpful patterns in your habits
- Provide gentle, non-judgmental suggestions
- Summarize your emotional trends
- Moderate community for safety

### What We DON'T DO ❌

- Make medical diagnoses
- Prescribe treatments or medications
- Share your data with third parties
- Create addictive engagement loops

### AI Safety Features

1. **Toxicity Detection** - Automatically flags harmful content
2. **Privacy First** - Data encrypted and never shared
3. **Pattern Recognition Only** - No diagnostic claims
4. **User Control** - You can export or delete all data anytime

---

## 📖 Page Flow

```
Landing Page
    ↓
Sign Up / Login
    ↓
Life Dashboard (Overview)
    ↓
┌─────────────┬──────────────┬───────────────┬──────────────┐
│             │              │               │              │
Habit Tracker  Mental Wellness  Community    Insights &
                                            Analytics
```

---

## 🎨 Design Philosophy

- **Gentle Colors** - Blue & green gradients for calm
- **No Dark Patterns** - Transparent, honest design
- **Accessible** - Clear typography, good contrast
- **Responsive** - Works on all devices

---

## 🔒 Privacy & Security

- 🔐 Passwords hashed with bcrypt
- 🔑 JWT-based authentication
- 🗄️ MongoDB with encrypted connections
- 📊 Anonymous analytics option
- 🚫 No third-party data sharing

---

## 🤝 Contributing

This is a student project demonstrating:
- Full-stack development
- Ethical AI implementation
- Modern web technologies
- Database design
- API architecture

---

## 📝 License

This project is for educational purposes.

---

## 🙏 Acknowledgments

Built with ethics, care, and human-first AI principles.

**LifeSphere** - Because life is more than productivity metrics.

---

## 📧 Contact

For questions or feedback about this project, please create an issue in the repository.

---

**Made with ❤️ for balanced living**
