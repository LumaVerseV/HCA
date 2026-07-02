# Harrison Christian Academy Management System

## Project Overview
Full-stack web application for Harrison Christian Academy featuring:
- Parent registration and student management
- Event/announcement posting system
- Payment and fee management
- Admin dashboard with role-based access control
- School branding with green primary color

## Tech Stack
- **Frontend:** Next.js 14, React, TypeScript, Tailwind CSS
- **Backend:** Express.js, Node.js
- **Database:** PostgreSQL
- **Authentication:** JWT-based auth
- **Styling:** Green color theme (primary: #10b981)

## Setup Checklist

- [x] Verify copilot-instructions.md exists
- [ ] Scaffold Next.js frontend
- [ ] Scaffold Express backend
- [ ] Install all dependencies
- [ ] Configure environment variables
- [ ] Create database schema
- [ ] Run development servers
- [ ] Verify application loads

## Key Features to Implement

1. **Website/Public:**
   - Event & announcement posting
   - Poster gallery
   - NPO and registration numbers display
   - Fee and uniform pricing
   - Contact form

2. **Parent Portal:**
   - Child registration form
   - Payment integration
   - Payment proof upload
   - Student information access (by ID)
   - Profile management

3. **Admin Dashboard:**
   - Student record management by grade
   - Event/announcement management
   - Payment/fee management
   - User role management
   - Role-based access restrictions

## Color Scheme
- Primary: #10b981 (Green)
- Secondary: School branding colors (to be specified)
- Neutral: Gray scale for UI

## Development Commands
```bash
# Frontend
cd frontend && npm run dev

# Backend
cd backend && npm start

# Both (from root)
npm run dev:all
```

## Database Setup
PostgreSQL connection string required in .env files for both frontend and backend.

## Notes
- Admins have role-based access (some cannot view payments)
- Parent registration requires payment attachment
- Student access requires valid student ID
- All school credentials must be publicly visible
