from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import auth, habits, wellness, community, insights, streak
from database import connect_db, close_db

app = FastAPI(
    title="LifeSphere API",
    description="Smart Living & Community Platform Backend",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001", "http://localhost:3002", "http://localhost:3003"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database events
@app.on_event("startup")
async def startup_db():
    await connect_db()

@app.on_event("shutdown")
async def shutdown_db():
    await close_db()

# Routes
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(habits.router, prefix="/api/habits", tags=["Habits"])
app.include_router(wellness.router, prefix="/api/wellness", tags=["Wellness"])
app.include_router(community.router, prefix="/api/community", tags=["Community"])
app.include_router(insights.router, prefix="/api/insights", tags=["Insights"])
app.include_router(streak.router, prefix="/api/streak", tags=["Streak"])

@app.get("/")
async def root():
    return {
        "message": "Welcome to LifeSphere API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
