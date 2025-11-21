# JWT Authorization & Session Management

This project is a small Vue.js application demonstrating core authentication concepts such as login, protected routes, role based access, and inactivity logout.

It is built with a focus on clarity, structure, and simple but effective state handling.

## Features

- ✅ Login with two mock users
- ✅ Session stored in localStorage
- ✅ Session restored automatically on page refresh
- ✅ Protected routes using Vue Router navigation guards
- ✅ Role based access control 
- ✅ Automatic logout after 5 minutes of inactivity
- ✅ Logout button in navigation
- ✅ Light and responsive UI using plain CSS

## Tech Stack

- Vue 3 (Composition API)
- Vue Router 4
- JavaScript (ES6+)
- Vite
- Plain CSS (no UI framework)

## Project Structure

```
src/
├── views/
│   ├── LoginPage.vue       # Login page
│   ├── PublicPage.vue      # Public page (no auth required)
│   ├── DashboardPage.vue   # Protected page (auth required)
│   └── AdminPage.vue       # Admin page (auth + admin role required)
├── services/
│   └── auth.js             # Authentication service
├── router/
│   └── index.js            # Vue Router configuration
├── App.vue                 # Root component with navigation
└── main.js                 # App entry point
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 3. Build for Production

```bash
npm run build
```

## Test Credentials

**Regular User:**
- Email: `user@test.com`
- Password: `user123`
- Access: Public, Dashboard

**Admin User:**
- Email: `admin@test.com`
- Password: `admin123`
- Access: Public, Dashboard, Admin

## Features Demonstration

### 1. Login Flow
- Navigate to `/login` or click "Go to Login" on the public page
- Enter credentials and submit
- Successfully authenticated users are redirected to the dashboard

### 2. Session Persistence
- Log in with valid credentials
- Refresh the page
- User remains logged in (token persisted in localStorage)

### 3. Auto-Logout (Inactivity)
- Log in and stay idle for 5 minutes
- System automatically logs out the user
- Any mouse movement or keyboard input resets the timer

### 4. Protected Routes
- `/dashboard` - Requires authentication
- `/admin` - Requires authentication + admin role
- Unauthenticated users attempting to access protected routes are redirected to login
- Users without required roles are redirected to dashboard

### 5. Route Access Control
- Public page: Accessible to everyone
- Dashboard: Authenticated users only
- Admin panel: Admin role required
- Navigation bar appears only when logged in

## How It Works

### Authentication Service (`services/auth.js`)
- Mock user database with predefined credentials
- Stores JWT token and user data in localStorage
- Provides methods for login, logout, and authorization checks

### Router Guards (`router/index.js`)
- `beforeEach` guard checks authentication status
- Redirects unauthenticated users to login page
- Validates role-based access for protected routes

### Inactivity Detection (`App.vue`)
- Monitors mouse movement, keyboard input, and clicks
- Resets 5-minute timer on any user activity
- Automatically logs out user when timer expires

### Session Management
- Token stored in `localStorage` under `jwt_token` key
- User data stored in `localStorage` under `user_data` key
- Session persists across page refreshes
- Cleared on logout or auto-logout

## Notes

- This is a front-end only implementation with mock authentication
- JWT tokens are simple strings (not real JWTs with signature verification)
- No backend API is required
- In production, would use shared CSS or framework like Tailwind
- Production applications should implement proper backend validation

