# Small React App Implementation Plan

## Tech Stack
- **React 19** with TypeScript
- **Vite** for build tooling
- **Shadcn/UI** components (pre-configured)
- **Tailwind v4** for styling
- **React Router v7** for routing
- **TanStack Query** for data fetching
- **React Hook Form** with Zod validation

## Project Structure Overview
The starter template includes:
- Complete Shadcn UI component library
- Authentication system with JWT token management
- API client with interceptors
- Testing setup (Vitest + Testing Library)
- Type definitions for User/Auth

## Page-by-Page Implementation Plan

### 1. Authentication Pages

#### Login Page (`/login`)
- **Components**: `LoginForm`, `Card`, `Input`, `Button`
- **Utils**: `validateEmail`, `handleApiError`
- **Types**: `LoginRequest`, `AuthResponse`
- **API**: `POST /auth/login`
- **Features**: Form validation, error handling, redirect after success

#### Signup Page (`/signup`) 
- **Components**: `SignupForm`, `Card`, `Input`, `Button`, `PasswordStrength`
- **Utils**: `validatePassword`, `formatValidationErrors`
- **Types**: `SignupRequest`, `AuthResponse`
- **API**: `POST /auth/signup`
- **Features**: Password confirmation, email validation, terms acceptance

### 2. Dashboard Pages

#### Dashboard Home (`/dashboard`)
- **Components**: `DashboardLayout`, `StatsCard`, `RecentActivity`, `WelcomeCard`
- **Utils**: `formatStats`, `dateUtils`
- **Types**: `DashboardStats`, `ActivityItem`
- **API**: `GET /dashboard/stats`, `GET /dashboard/activity`
- **Features**: User stats overview, recent activities list

#### Profile Page (`/dashboard/profile`)
- **Components**: `ProfileForm`, `AvatarUpload`, `PasswordChangeForm`
- **Utils**: `validateProfileData`, `imageUpload`
- **Types**: `UpdateProfileRequest`, `User`
- **API**: `PUT /users/profile`, `POST /users/avatar`
- **Features**: Edit personal info, change password, upload avatar

### 3. Admin Pages (Role-based)

#### User Management (`/admin/users`)
- **Components**: `UserTable`, `UserDialog`, `RoleSelect`, `SearchInput`
- **Utils**: `filterUsers`, `sortUsers`, `formatUserData`
- **Types**: `GetUsersParams`, `CreateUserRequest`, `User[]`
- **API**: `GET /users`, `POST /users`, `PUT /users/:id`, `DELETE /users/:id`
- **Features**: CRUD operations, role management, search/filter

### 4. Common Components & Layout

#### App Layout (`src/components/layout/`)
- **Components**: `AppSidebar`, `Header`, `Breadcrumb`, `ThemeToggle`
- **Utils**: `menuItems`, `getActivePath`
- **Features**: Navigation, theme switching, responsive layout

#### Error Handling
- **Components**: `ErrorBoundary`, `NotFound`, `ErrorPage`
- **Utils**: `errorMessages`, `logError`
- **Features**: 404 page, error boundaries, fallback UI

### 5. Routing Setup (`src/App.tsx`)
- **Components**: `ProtectedRoute`, `AdminRoute`, `PublicRoute`
- **Utils**: `checkAuth`, `getUserRole`
- **Features**: Route protection, role-based access, redirects

### 6. State Management & Hooks
- **Hooks**: `useAuth`, `useUser`, `useLocalStorage`
- **Utils**: `authHelpers`, `storageHelpers`
- **Features**: Authentication state, user preferences, persistence

## Implementation Phases

### Phase 1: Core Setup
1. Setup routing with React Router
2. Implement authentication pages (login/signup)
3. Create protected route system
4. Setup app layout with sidebar

### Phase 2: User Features  
1. Dashboard home page
2. User profile management
3. Theme/settings functionality

### Phase 3: Admin Features
1. User management page (admin only)
2. Role-based permissions
3. Admin dashboard

### Phase 4: Polish & Testing
1. Error handling improvements
2. Loading states and skeletons
3. Responsive design refinements
4. Unit tests for components
5. E2E tests for critical flows

## API Endpoints Required
- `POST /auth/login` - User login
- `POST /auth/signup` - User registration  
- `POST /auth/refresh-tokens` - Token refresh (already implemented)
- `GET /dashboard/stats` - Dashboard statistics
- `GET /dashboard/activity` - Recent user activity
- `PUT /users/profile` - Update user profile
- `POST /users/avatar` - Upload user avatar
- `GET /users` - List users (admin)
- `POST /users` - Create user (admin)
- `PUT /users/:id` - Update user (admin)
- `DELETE /users/:id` - Delete user (admin)

## Existing Assets Utilized
- All Shadcn UI components (pre-configured)
- Authentication utilities and types
- API client with interceptors
- Form validation with React Hook Form + Zod
- Theme system with next-themes
- Testing setup with Vitest

This plan provides a complete small application with authentication, user management, and admin functionality while leveraging the existing robust foundation.