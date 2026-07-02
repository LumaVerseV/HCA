# 🚀 Quick Start Guide - Harrison Christian Academy System

## ✅ Prerequisites

Before you begin, ensure you have **Node.js** (v18+) and **npm** installed on your system.

### Install Node.js

1. **Download Node.js:**
   - Visit [nodejs.org](https://nodejs.org/)
   - Download the LTS (Long Term Support) version
   - Run the installer and follow the setup wizard
   - Choose to install npm when prompted

2. **Verify Installation:**
   Open PowerShell and run:
   ```powershell
   node -v
   npm -v
   ```
   You should see version numbers for both.

## 📦 Installation Steps

### 1. Install All Dependencies

```powershell
# From the workspace root directory
npm run install:all
```

This will install dependencies for:
- Root project
- Frontend (Next.js)
- Backend (Express)

### 2. Configure Environment Variables

The backend `.env` file is already configured for local development:
- Database: PostgreSQL on localhost:5432
- Backend Port: 5000
- Frontend: Configured to connect to localhost:5000

For production, update the `.env` files with your actual credentials.

### 3. (Optional) Set up PostgreSQL Database

If you want to use the database features:

1. **Install PostgreSQL** from [postgresql.org](https://www.postgresql.org/)
2. **Create database:**
   ```sql
   CREATE DATABASE harrison_academy;
   ```
3. Update `.env` files with your database credentials

## 🎯 Running the Project

### Option A: Start Both Servers Together

```powershell
npm run dev:all
```

This will start:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000

### Option B: Start Servers Separately

**Terminal 1 - Frontend:**
```powershell
npm run dev:frontend
```
Access at: http://localhost:3000

**Terminal 2 - Backend:**
```powershell
npm run dev:backend
```
Access at: http://localhost:5000

### Option C: Use VS Code Tasks

1. Press `Ctrl+Shift+P` and type "Run Task"
2. Select "Start All (Frontend + Backend)"

## 📋 Available Commands

From the workspace root:

```bash
npm run dev:frontend      # Start frontend dev server
npm run dev:backend       # Start backend dev server
npm run dev:all          # Start both servers
npm run install:all      # Install all dependencies
npm run build:all        # Build both projects
```

## 🌐 Access the Application

Once servers are running:

- **Homepage**: http://localhost:3000
- **API Health Check**: http://localhost:5000/api/health
- **Events**: http://localhost:3000/events
- **Student Portal**: http://localhost:3000/student-portal
- **Registration**: http://localhost:3000/register
- **Fees & Uniforms**: http://localhost:3000/fees
- **Contact**: http://localhost:3000/contact

## ⚙️ Project Structure

```
workspace/
├── frontend/              # Next.js application
│   ├── app/              # Pages and routes
│   ├── components/       # React components
│   ├── lib/              # Utilities
│   └── public/           # Static files
├── backend/              # Express.js server
│   └── src/              # TypeScript source
├── .vscode/
│   └── tasks.json        # VS Code tasks
├── .env.example          # Environment template
└── README.md             # This file
```

## 🔍 Troubleshooting

### npm not found
- Ensure Node.js is installed (see Prerequisites)
- Restart PowerShell after installing Node.js

### Port already in use
- Backend default: 5000 → Change `PORT` in `backend/.env`
- Frontend default: 3000 → Add `-p PORT_NUMBER` to next dev command

### Module not found errors
- Delete `node_modules` and `.next` folders
- Run `npm run install:all` again

### Database connection errors
- Verify PostgreSQL is running
- Check credentials in `backend/.env`
- For now, the app works without a database (demo mode)

## 📚 Project Features

✅ Event & Announcement Posting  
✅ Parent Registration Form  
✅ Payment Proof Upload  
✅ Student Portal (by ID)  
✅ Fees & Uniform Pricing  
✅ Contact Form  
✅ School Credentials Display  
✅ Admin Dashboard (Ready for implementation)  
✅ Role-based Access Control (Framework ready)  

## 🎨 Color Theme

Primary Green: `#10b981`  
Dark Green: `#059669`  
Light Green: `#6ee7b7`

## 📞 Next Steps

1. Install Node.js if not already done
2. Run `npm run install:all` to install dependencies
3. Run `npm run dev:all` to start both servers
4. Open http://localhost:3000 in your browser
5. Explore the application features

Enjoy! 🎉
