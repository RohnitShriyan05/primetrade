# PrimeTrade - Quick Start Guide

## ✅ Current Status
Both backend and frontend are running successfully!

- **Backend API**: http://127.0.0.1:8000
- **API Docs (Swagger)**: http://127.0.0.1:8000/docs
- **Frontend**: http://localhost:3001

## 🚀 Running the Application

### Backend
```bash
cd /home/rvs/Documents/primetrade/backend
./start.sh
```

Or manually:
```bash
cd /home/rvs/Documents/primetrade/backend
source venv/bin/activate
python -m uvicorn main:app --reload
```

### Frontend
```bash
cd /home/rvs/Documents/primetrade/frontend
npm run dev
```

## 🧪 Test the APIs

### 1. Register a User
```bash
curl -X POST http://127.0.0.1:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","username":"myuser","password":"mypass123"}'
```

### 2. Login
```bash
curl -X POST http://127.0.0.1:8000/api/v1/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=myuser&password=mypass123"
```

### 3. Create a Task (with JWT token)
```bash
TOKEN="your_token_here"
curl -X POST http://127.0.0.1:8000/api/v1/tasks/ \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"My Task","description":"Task details","priority":"high"}'
```

### 4. Get All Tasks
```bash
curl -X GET http://127.0.0.1:8000/api/v1/tasks/ \
  -H "Authorization: Bearer $TOKEN"
```

## 🎯 Using the Frontend

1. Open http://localhost:3001
2. Click "Register" to create an account
3. Login with your credentials
4. Use the dashboard to:
   - Create new tasks
   - Mark tasks as complete
   - Edit task details
   - Delete tasks

## 🔧 Key Files

- **Backend Config**: `/backend/.env`
- **Frontend Config**: `/frontend/.env.local`
- **Database**: `/backend/primetrade.db` (SQLite)
- **API Routes**: `/backend/app/routes/`
- **Models**: `/backend/app/models.py`

## 📝 Important Notes

1. **Database**: Currently using SQLite (primetrade.db). To use PostgreSQL:
   - Install PostgreSQL
   - Update `DATABASE_URL` in `.env`
   - Restart the backend

2. **Secret Key**: Change `SECRET_KEY` in production to a secure random value

3. **CORS**: Backend allows `http://localhost:3000` by default. Update in `main.py` if needed.

4. **Dependencies**:
   - Backend requires Python 3.12+
   - Frontend requires Node.js 18+
   - bcrypt is pinned to 4.0.1 for compatibility

## 🐛 Troubleshooting

**Port already in use:**
```bash
pkill -f uvicorn  # Kill backend
pkill -f next     # Kill frontend
```

**Database locked:**
```bash
rm backend/primetrade.db  # Delete and restart
```

**Module not found:**
```bash
cd backend
source venv/bin/activate
pip install -r requirements.txt
```

## 🎉 You're All Set!

Visit http://localhost:3001 to start using the application.
