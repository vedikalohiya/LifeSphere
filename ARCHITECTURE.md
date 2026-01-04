# LifeSphere - Project Architecture

## System Overview

LifeSphere is a full-stack web application built with modern technologies and ethical AI principles.

```
┌─────────────────────────────────────────────────────────────┐
│                     Client Browser                          │
│                   (Next.js Frontend)                        │
└────────────────────┬────────────────────────────────────────┘
                     │ HTTP/REST API
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                   FastAPI Backend                           │
│  ┌──────────────┬──────────────┬──────────────────────┐   │
│  │ Auth Routes  │ Habit Routes │ Wellness Routes      │   │
│  │ Community    │ Insights     │ AI Engine            │   │
│  └──────────────┴──────────────┴──────────────────────┘   │
└────────────────────┬────────────────────────────────────────┘
                     │ Motor (Async Driver)
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                   MongoDB Database                          │
│  ┌──────────┬───────────┬────────────┬──────────────┐     │
│  │  Users   │  Habits   │  Wellness  │  Community   │     │
│  │ Insights │  Goals    │            │              │     │
│  └──────────┴───────────┴────────────┴──────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

## Frontend Architecture (Next.js)

### App Router Structure
```
app/
├── layout.tsx              # Root layout with providers
├── page.tsx                # Landing page
├── globals.css             # Global styles
├── login/page.tsx          # Authentication
├── signup/page.tsx         # Registration
└── dashboard/              # Protected routes
    ├── layout.tsx          # Dashboard layout with sidebar
    ├── page.tsx            # Dashboard home
    ├── habits/page.tsx     # Habit tracker
    ├── wellness/page.tsx   # Mental wellness
    ├── community/page.tsx  # Community forum
    ├── insights/page.tsx   # Analytics
    └── settings/page.tsx   # User settings
```

### Key Components
- **Navigation**: Sidebar with active state
- **Charts**: Recharts for data visualization
- **Forms**: React Hook Form with validation
- **State**: React hooks (useState, useEffect)
- **Styling**: Tailwind CSS with custom theme

## Backend Architecture (FastAPI)

### API Structure
```
backend/
├── main.py                 # FastAPI app & middleware
├── database.py             # MongoDB connection
├── models.py               # Pydantic models
├── db_utils.py             # Database repositories
├── ai_engine.py            # AI insight engine
└── routes/
    ├── auth.py             # JWT authentication
    ├── habits.py           # Habit CRUD
    ├── wellness.py         # Mood & journal
    ├── community.py        # Posts & moderation
    └── insights.py         # AI patterns & stats
```

### Key Features
- **Async/Await**: All database operations are async
- **JWT Auth**: Secure token-based authentication
- **Validation**: Pydantic models for request/response
- **CORS**: Configured for frontend access
- **Auto Docs**: OpenAPI/Swagger at `/docs`

## Database Schema (MongoDB)

### Collections

#### users
```json
{
  "_id": ObjectId,
  "name": String,
  "email": String (unique),
  "password": String (hashed),
  "created_at": DateTime
}
```

#### habits
```json
{
  "_id": ObjectId,
  "user_id": String,
  "sleep_hours": Float,
  "water_glasses": Int,
  "screen_time_hours": Float,
  "physical_activity": String,
  "date": DateTime,
  "created_at": DateTime
}
```

#### wellness
```json
{
  "_id": ObjectId,
  "user_id": String,
  "mood": Enum (great, good, okay, low, stressed),
  "stress_level": Int (1-10),
  "journal_entry": String (optional),
  "date": DateTime,
  "created_at": DateTime
}
```

#### community
```json
{
  "_id": ObjectId,
  "user_id": String,
  "author": String (can be "Anonymous"),
  "content": String,
  "room": Enum (stress, daily, hobbies, motivation),
  "is_anonymous": Boolean,
  "upvotes": Int,
  "flagged": Boolean,
  "created_at": DateTime
}
```

#### insights
```json
{
  "_id": ObjectId,
  "user_id": String,
  "insight_type": String,
  "content": String,
  "confidence": Float,
  "created_at": DateTime
}
```

#### habit_goals
```json
{
  "_id": ObjectId,
  "user_id": String,
  "sleep_goal": Float,
  "water_goal": Int,
  "screen_time_limit": Float
}
```

## AI Engine Architecture

### Pattern Detection Algorithms

```
AI Engine
├── Sleep-Mood Correlation
│   └── Linear regression on sleep vs mood
├── Screen Time Impact
│   └── Rule-based threshold detection
├── Activity Benefits
│   └── Frequency analysis
├── Journaling Impact
│   └── Mood comparison on journal days
└── Stress Trends
    └── Moving average analysis
```

### Content Moderation

```
Moderation Engine
├── Toxicity Detection
│   └── Keyword matching + ML (future)
├── Positive Suggestions
│   └── Context-aware rephrasing
└── Auto-flagging
    └── Threshold-based filtering
```

## Security Features

1. **Password Security**
   - Bcrypt hashing
   - Salt rounds: 12

2. **JWT Tokens**
   - HS256 algorithm
   - 30-minute expiration
   - Refresh token support (future)

3. **Data Privacy**
   - User data isolation
   - Anonymous community posting
   - Export/delete capabilities

4. **Input Validation**
   - Pydantic models
   - Type checking
   - Length limits

## Performance Optimizations

1. **Database**
   - Indexes on user_id, date
   - Query result limiting
   - Async operations

2. **Frontend**
   - Next.js automatic code splitting
   - Image optimization
   - CSS purging (Tailwind)

3. **Backend**
   - Async database operations
   - Connection pooling
   - Response caching (future)

## Scalability Considerations

### Horizontal Scaling
- Stateless API design
- JWT tokens (no server sessions)
- MongoDB replica sets

### Vertical Scaling
- Async I/O for concurrency
- Database indexing
- Query optimization

### Future Improvements
- Redis for caching
- CDN for static assets
- Load balancing
- Microservices architecture

## Deployment Architecture

```
Production Environment:

Frontend (Vercel/Netlify)
    ↓
Backend (Railway/Render/AWS)
    ↓
Database (MongoDB Atlas)
```

## Monitoring & Analytics (Future)

- Error tracking (Sentry)
- Performance monitoring (New Relic)
- User analytics (Privacy-first)
- Logs aggregation

## Testing Strategy (Future Implementation)

### Frontend
- Unit tests: Jest
- Component tests: React Testing Library
- E2E tests: Playwright

### Backend
- Unit tests: pytest
- Integration tests: TestClient
- Load tests: Locust

## Development Workflow

1. **Feature Branch**
   ```bash
   git checkout -b feature/new-feature
   ```

2. **Development**
   - Frontend: `npm run dev`
   - Backend: `python main.py`

3. **Testing**
   - Manual testing
   - API testing via `/docs`

4. **Deployment**
   - Build: `npm run build`
   - Deploy to hosting platform

## API Design Principles

1. **RESTful**: Standard HTTP methods
2. **Consistent**: Uniform response format
3. **Versioned**: `/api/v1/...` (future)
4. **Documented**: OpenAPI/Swagger
5. **Error Handling**: Meaningful error messages

## Code Quality Standards

### TypeScript/JavaScript
- ESLint configuration
- Prettier formatting
- Type safety required

### Python
- PEP 8 style guide
- Type hints
- Docstrings for functions

## Environment Variables

### Required Variables

**Frontend:**
- `NEXT_PUBLIC_API_URL`: Backend API URL

**Backend:**
- `MONGODB_URL`: Database connection
- `DATABASE_NAME`: Database name
- `SECRET_KEY`: JWT secret
- `ALGORITHM`: JWT algorithm
- `ACCESS_TOKEN_EXPIRE_MINUTES`: Token expiry

## Ethical AI Implementation

### Design Principles

1. **No Medical Claims**
   - Pattern recognition only
   - Suggestions, not prescriptions
   - Clear disclaimers

2. **User Control**
   - Opt-in AI analysis
   - Data export capability
   - Account deletion

3. **Transparency**
   - Explain AI decisions
   - Show confidence levels
   - User feedback loops

4. **Safety First**
   - Content moderation
   - Toxicity detection
   - Community guidelines

## Future Roadmap

### Phase 1 (Current)
- ✅ Core features
- ✅ Basic AI insights
- ✅ Community platform

### Phase 2 (Next)
- [ ] Mobile app (React Native)
- [ ] Advanced ML models
- [ ] Social features (friends)
- [ ] Habit streaks & rewards

### Phase 3 (Future)
- [ ] Wearable integration
- [ ] Voice journal entries
- [ ] Personalized AI coach
- [ ] Export to PDF reports

---

**LifeSphere** - Built with modern architecture and ethical AI principles.
