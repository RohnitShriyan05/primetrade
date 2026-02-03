# Frontend README

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Environment Variables

Create `.env.local` file:

```
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

For production, update to your backend URL.

## Features

### Authentication
- JWT token stored in localStorage
- Automatic token injection in API requests
- Protected routes with redirect
- Auto-logout on token expiration

### Task Management
- Create, read, update, delete tasks
- Toggle completion status
- Priority levels (low, medium, high)
- Real-time UI updates

### User Interface
- Responsive design
- Loading states
- Error/success notifications
- Modal dialogs

## Project Structure

```
app/
├── layout.tsx          # Root layout with AuthProvider
├── page.tsx            # Home (redirects to login/dashboard)
├── globals.css         # Tailwind styles
├── login/
│   └── page.tsx        # Login form
├── register/
│   └── page.tsx        # Registration form
└── dashboard/
    └── page.tsx        # Protected dashboard

lib/
├── api.ts              # Axios client & API functions
└── authContext.tsx     # Auth state management
```

## API Integration

All API calls go through the `lib/api.ts` module:

```typescript
import {authApi,taskApi} from '@/lib/api';

// Usage
await authApi.login(username,password);
await taskApi.getTasks();
```

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel login
vercel deploy
```

### Docker
```bash
docker build -t primetrade-frontend .
docker run -p 3000:3000 primetrade-frontend
```

### Manual
```bash
npm run build
npm start
```

## Customization

### Styling
Edit `tailwind.config.js` for theme customization.

### API URL
Update `NEXT_PUBLIC_API_URL` in `.env.local`.

### Auth Logic
Modify `lib/authContext.tsx` for custom auth flows.
