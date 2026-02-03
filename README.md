# PrimeTrade - Scalable REST API with Authentication

A production-ready full-stack application featuring a FastAPI backend with JWT authentication, role-based access control, and a Next.js frontend with TailwindCSS.

## Features

### Backend
- **Authentication & Authorization**: JWT-based auth with bcrypt password hashing
- **Role-Based Access Control**: User and Admin roles with permission management
- **RESTful API Design**: Clean API structure following REST principles
- **Database**: PostgreSQL with SQLAlchemy ORM
- **API Versioning**: `/api/v1/` prefix for future compatibility
- **Input Validation**: Pydantic schemas for request/response validation
- **Error Handling**: Global exception handlers with proper status codes
- **Auto Documentation**: Swagger UI at `/docs`

### Frontend
- **Modern UI**: Next.js 14 with App Router and TailwindCSS
- **Authentication Flow**: Register, login, protected routes
- **Task Management**: Full CRUD operations with real-time updates
- **Role Display**: Visual indicators for user roles
- **Responsive Design**: Mobile-friendly interface

## Tech Stack

### Backend
- FastAPI 0.109
- PostgreSQL
- SQLAlchemy 2.0
- JWT (python-jose)
- Bcrypt (passlib)
- Pydantic v2

### Frontend
- Next.js 14
- TypeScript
- TailwindCSS
- Axios

## Quick Start

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
# or
venv\Scripts\activate  # Windows
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Setup environment variables:
```bash
cp .env.example .env
```

Edit `.env` and configure:
```
DATABASE_URL=postgresql://user:password@localhost:5432/primetrade
SECRET_KEY=your-secret-key-min-32-chars
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

5. Start PostgreSQL and create database:
```bash
createdb primetrade
```

6. Run the server:
```bash
uvicorn main:app --reload
```

Backend runs at `http://localhost:8000`
API docs at `http://localhost:8000/docs`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Setup environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

4. Run development server:
```bash
npm run dev
```

Frontend runs at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login (returns JWT)
- `GET /api/v1/auth/me` - Get current user (protected)

### Tasks
- `POST /api/v1/tasks/` - Create task (protected)
- `GET /api/v1/tasks/` - Get user's tasks (protected)
- `GET /api/v1/tasks/{id}` - Get specific task (protected)
- `PUT /api/v1/tasks/{id}` - Update task (protected)
- `DELETE /api/v1/tasks/{id}` - Delete task (protected)
- `GET /api/v1/tasks/all/admin` - Get all tasks (admin only)

## Database Schema

### Users Table
- `id` (PK)
- `email` (unique)
- `username` (unique)
- `hashedPassword`
- `role` (user/admin)
- `isActive`
- `createdAt`

### Tasks Table
- `id` (PK)
- `title`
- `description`
- `completed`
- `priority`
- `userId` (FK)
- `createdAt`
- `updatedAt`

## Security Features

- Password hashing with bcrypt (cost factor 12)
- JWT tokens with expiration
- OAuth2 password flow
- Protected routes with dependency injection
- Role-based access control
- Input sanitization via Pydantic
- CORS configuration

## Project Structure

```
primetrade/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── config.py          # Settings management
│   │   ├── database.py        # DB connection
│   │   ├── models.py          # SQLAlchemy models
│   │   ├── schemas.py         # Pydantic schemas
│   │   ├── auth.py            # JWT & password utils
│   │   ├── dependencies.py    # Auth dependencies
│   │   └── routes/
│   │       ├── auth.py        # Auth endpoints
│   │       └── tasks.py       # Task endpoints
│   ├── main.py                # FastAPI app
│   ├── requirements.txt
│   └── .env
└── frontend/
    ├── app/
    │   ├── layout.tsx
    │   ├── page.tsx
    │   ├── globals.css
    │   ├── login/
    │   ├── register/
    │   └── dashboard/
    ├── lib/
    │   ├── api.ts             # API client
    │   └── authContext.tsx    # Auth state
    ├── package.json
    └── .env.local
```

## Scalability Considerations

### Current Implementation
- Modular architecture for easy feature addition
- Stateless JWT authentication (horizontal scaling ready)
- Connection pooling with SQLAlchemy
- Async-ready FastAPI framework

### Future Enhancements

**Caching Layer**
```python
# Redis for session/token caching
import redis
cache=redis.Redis(host='localhost',port=6379,db=0)
```

**Database Optimization**
- Read replicas for query distribution
- Database indexing on frequently queried fields
- Query optimization with `select_related`

**Microservices Architecture**
- Auth service (user management, JWT)
- Task service (CRUD operations)
- Notification service (email/SMS)
- API Gateway (Kong/Traefik)

**Load Balancing**
```nginx
upstream backend{
    server backend1:8000;
    server backend2:8000;
    server backend3:8000;
}
```

**Containerization**
```dockerfile
# Example Dockerfile for backend
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn","main:app","--host","0.0.0.0","--port","8000"]
```

**Monitoring & Logging**
- ELK Stack (Elasticsearch, Logstash, Kibana)
- Prometheus + Grafana for metrics
- Sentry for error tracking

**CI/CD Pipeline**
- GitHub Actions for automated testing
- Docker Hub for image registry
- Kubernetes for orchestration

## Testing

### Backend Tests
```bash
cd backend
pytest tests/
```

### Frontend Tests
```bash
cd frontend
npm run test
```

## Deployment

### Backend (Docker)
```bash
docker build -t primetrade-api .
docker run -p 8000:8000 primetrade-api
```

### Frontend (Vercel)
```bash
vercel deploy
```

## API Response Format

### Success Response
```json
{
  "id":1,
  "title":"Task title",
  "completed":false
}
```

### Error Response
```json
{
  "detail":"Error message",
  "message":"Additional context"
}
```

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/name`)
3. Commit changes (`git commit -m 'Add feature'`)
4. Push to branch (`git push origin feature/name`)
5. Open Pull Request

## License

MIT License

## Author

Built for the PrimeTrade technical assessment

## Support

For issues or questions, open an issue on GitHub
