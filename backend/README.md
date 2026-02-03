# Backend README

## API Documentation

Visit `http://localhost:8000/docs` for interactive Swagger documentation.

## Environment Variables

Required environment variables in `.env`:

```
DATABASE_URL=postgresql://user:password@localhost:5432/primetrade
SECRET_KEY=your-secret-key-change-this-in-production-min-32-chars
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

## Running Locally

```bash
# Create and activate virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run server
uvicorn main:app --reload

# Run with custom port
uvicorn main:app --reload --port 8080
```

## Database Migration

The application auto-creates tables on startup. For production, use Alembic:

```bash
# Initialize migrations
alembic init migrations

# Create migration
alembic revision --autogenerate -m "Initial migration"

# Apply migration
alembic upgrade head
```

## Creating Admin User

Register a user normally, then update their role in the database:

```sql
UPDATE users SET role='admin' WHERE username='adminuser';
```

## Testing APIs with cURL

### Register
```bash
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","username":"testuser","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=testuser&password=password123"
```

### Create Task
```bash
curl -X POST http://localhost:8000/api/v1/tasks/ \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"My Task","description":"Task details","priority":"high"}'
```

## Production Deployment

1. Update `SECRET_KEY` to a secure random value
2. Set `DATABASE_URL` to production database
3. Disable auto table creation in `main.py`
4. Use environment-based configuration
5. Enable HTTPS
6. Setup proper CORS origins
7. Implement rate limiting
8. Add logging and monitoring
