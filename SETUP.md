# LifeSphere - Setup Instructions

## Quick Start Guide

### 1. Install Dependencies

#### Frontend
```powershell
npm install
```

#### Backend
```powershell
cd backend
pip install -r requirements.txt
```

### 2. Setup MongoDB

**Option A: Local MongoDB**
```powershell
# Download from https://www.mongodb.com/try/download/community
# Install and run MongoDB service
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `backend/.env` with your connection string

### 3. Configure Environment Variables

**Frontend** `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

**Backend** `backend/.env`:
```env
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=lifesphere
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### 4. Run the Application

**Terminal 1 - Backend:**
```powershell
cd backend
python main.py
```

**Terminal 2 - Frontend:**
```powershell
npm run dev
```

### 5. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

## Development Tips

### Hot Reload
Both frontend and backend support hot reload during development.

### Database Management
View your MongoDB data using:
- MongoDB Compass (GUI)
- Command line: `mongosh`

### API Testing
Use the interactive docs at http://localhost:8000/docs to test API endpoints.

## Troubleshooting

### Port Already in Use
```powershell
# Frontend (3000)
npm run dev -- -p 3001

# Backend (8000)
python main.py  # Edit main.py to change port
```

### MongoDB Connection Error
- Check if MongoDB service is running
- Verify connection string in `.env`
- Ensure network access if using MongoDB Atlas

### Module Not Found
```powershell
# Frontend
npm install

# Backend
pip install -r requirements.txt
```

## Production Deployment

### Frontend (Vercel)
```powershell
npm run build
# Deploy to Vercel
```

### Backend (Railway/Render)
```powershell
# Add Procfile:
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

### Environment Variables
Update all `.env` files with production values:
- Change SECRET_KEY
- Update API URLs
- Set production MongoDB URL

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

**Happy Coding! 🚀**
