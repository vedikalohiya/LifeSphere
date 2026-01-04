# Installation Troubleshooting Guide

## Common Installation Issues

### Issue 1: install.bat fails immediately

**Cause:** The batch script exits on any error.

**Solution:** Use the PowerShell script instead:
```powershell
.\install.ps1
```

Or install manually:
```powershell
# Frontend
npm install

# Backend
cd backend
pip install -r requirements.txt
cd ..
```

---

### Issue 2: npm install takes a long time or fails

**Symptoms:**
- Installation hangs
- Network timeout errors
- Package download errors

**Solutions:**

1. **Clear npm cache:**
```powershell
npm cache clean --force
npm install
```

2. **Use different registry:**
```powershell
npm install --registry=https://registry.npmjs.org/
```

3. **Install with legacy peer deps:**
```powershell
npm install --legacy-peer-deps
```

---

### Issue 3: pip install fails (torch, scikit-learn)

**Symptoms:**
- "Building wheel failed"
- "Microsoft Visual C++ required"
- Takes very long time

**Solutions:**

1. **Install packages one by one:**
```powershell
cd backend
pip install fastapi uvicorn pydantic python-jose[cryptography] passlib[bcrypt]
pip install python-multipart motor pymongo python-dotenv
pip install numpy pandas
pip install scikit-learn
pip install torch --index-url https://download.pytorch.org/whl/cpu
cd ..
```

2. **Install without torch (optional for basic functionality):**
```powershell
cd backend
pip install fastapi uvicorn pydantic python-jose[cryptography]
pip install passlib[bcrypt] python-multipart motor pymongo
pip install python-dotenv scikit-learn numpy pandas
cd ..
```

3. **Windows: Install Visual C++ Build Tools if needed:**
- Download from: https://visualstudio.microsoft.com/visual-cpp-build-tools/
- Or use precompiled wheels

---

### Issue 4: MongoDB not installed

**Symptoms:**
- "Cannot connect to MongoDB"
- "Connection refused"

**Solutions:**

1. **Install MongoDB locally:**
   - Download: https://www.mongodb.com/try/download/community
   - Install and start the service

2. **Use MongoDB Atlas (Cloud - Free):**
   - Sign up: https://www.mongodb.com/cloud/atlas
   - Create free cluster
   - Get connection string
   - Update `backend/.env`:
     ```env
     MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/
     ```

3. **Check if MongoDB is running:**
```powershell
mongosh
# If connected, MongoDB is running
```

---

### Issue 5: Port already in use

**Symptoms:**
- "Port 3000 is already in use"
- "Port 8000 is already in use"

**Solutions:**

1. **Frontend (3000):**
```powershell
npm run dev -- -p 3001
```

2. **Backend (8000):**
Edit `backend/main.py`, change last line:
```python
uvicorn.run(app, host="0.0.0.0", port=8001)
```

---

### Issue 6: Module import errors

**Symptoms:**
- "ModuleNotFoundError: No module named 'fastapi'"
- "ModuleNotFoundError: No module named 'next'"

**Solutions:**

1. **Frontend:**
```powershell
rm -r node_modules
rm package-lock.json
npm install
```

2. **Backend:**
```powershell
cd backend
pip uninstall -y fastapi uvicorn
pip install -r requirements.txt
cd ..
```

---

### Issue 7: Python version too old

**Symptoms:**
- "Python 3.9 or higher required"
- Syntax errors in Python code

**Solution:**
- Install Python 3.9+: https://www.python.org/downloads/
- Verify: `python --version`

---

### Issue 8: Node.js version too old

**Symptoms:**
- "Node version must be >= 18"
- npm errors

**Solution:**
- Install Node.js 18+: https://nodejs.org/
- Verify: `node --version`

---

## Quick Install Commands (Manual)

### Minimal Install (Without ML libraries)

**Frontend:**
```powershell
npm install
```

**Backend (Core only):**
```powershell
cd backend
pip install fastapi uvicorn pydantic python-jose[cryptography] passlib[bcrypt] python-multipart motor pymongo python-dotenv
cd ..
```

This will run the app without AI insights, but all other features work.

---

### Full Install (With ML)

**Frontend:**
```powershell
npm install
```

**Backend (All features):**
```powershell
cd backend
pip install -r requirements.txt
cd ..
```

---

## Testing Installation

### Test Frontend:
```powershell
npm run dev
# Should start on http://localhost:3000
```

### Test Backend:
```powershell
cd backend
python main.py
# Should show: "Uvicorn running on http://0.0.0.0:8000"
```

### Test MongoDB:
```powershell
mongosh
# Should connect to MongoDB shell
```

---

## Alternative: Manual Step-by-Step

If automated scripts fail, install manually:

### Step 1: Check Prerequisites
```powershell
node --version   # Should be 18+
python --version # Should be 3.9+
mongosh          # Should connect
```

### Step 2: Install Frontend
```powershell
npm install
```

### Step 3: Install Backend (Core)
```powershell
cd backend
pip install fastapi==0.109.0 uvicorn==0.27.0
pip install pydantic==2.5.3
pip install python-jose[cryptography]==3.3.0
pip install passlib[bcrypt]==1.7.4
pip install python-multipart==0.0.6
pip install motor==3.3.2 pymongo==4.6.1
pip install python-dotenv==1.0.0
cd ..
```

### Step 4: Install Backend (AI - Optional)
```powershell
cd backend
pip install scikit-learn==1.4.0
pip install numpy==1.26.3
pip install pandas==2.1.4
cd ..
```

### Step 5: Test Run
```powershell
# Terminal 1
cd backend
python main.py

# Terminal 2 (new terminal)
npm run dev
```

---

## Still Having Issues?

### Check Error Messages
- Read the error output carefully
- Look for specific package names that failed
- Search for the error message online

### Verify Files Exist
```powershell
# Should all return "exists"
Test-Path package.json
Test-Path backend\requirements.txt
Test-Path backend\main.py
Test-Path app\page.tsx
```

### System Requirements
- **Windows 10/11** (or macOS/Linux)
- **16GB RAM** recommended (8GB minimum)
- **5GB free disk space**
- **Internet connection** for package downloads

---

## Success Indicators

You'll know installation worked when:
- ✅ `npm install` completes without critical errors
- ✅ `pip install -r requirements.txt` completes
- ✅ `python backend/main.py` starts without errors
- ✅ `npm run dev` starts on port 3000
- ✅ Browser loads http://localhost:3000

---

## Get Help

If you're still stuck:
1. Check error messages carefully
2. Try manual installation steps above
3. Use minimal install (without ML) first
4. Test each component separately
