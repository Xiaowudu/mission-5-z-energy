# Z Energy App - Team Quick Start Guide

Welcome to the Z Energy App team!

## 📋 Prerequisites

- Node.js (v18 or higher)
- Git
- MongoDB or MongoDB Atlas account
- VS Code (recommended)

## 🚀 First Time Setup

### 1. Accept GitHub Invitation
Check your email and accept the repository invitation.

### 2. Clone the Repository
```bash
git clone https://github.com/MR-2026-FT-Feb-L5ADV/mission-5-phase-2-t4-turei-amy-hunter-xiaoyan.git
cd mission-5-phase-2-t4-turei-amy-hunter-xiaoyan
```

### 3. Set Up Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with real values
npm run dev
```

### 4. Set Up Frontend (New Terminal)
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with real values
npm run dev
```

## 📝 Daily Workflow

### Before Starting Work:
```bash
git pull origin main
```

### After Making Changes:
```bash
git add .
git commit -m "Clear descriptive message"
git pull origin main
git push origin main
```

## 🐛 Common Issues

**Port in use**: Change PORT in .env
**Cannot connect to MongoDB**: Check MONGODB_URI
**Module not found**: Delete node_modules and run npm install

## ✅ New Member Checklist

- [ ] Accepted GitHub invitation
- [ ] Cloned repository
- [ ] Installed dependencies
- [ ] Created .env files
- [ ] Backend running
- [ ] Frontend running
- [ ] Read PROJECT-STRUCTURE.md
- [ ] Made test commit

---

**Team**: Turei, Amy, Hunter, Xiaoyan  
**Mentor**: Andrew Ford
