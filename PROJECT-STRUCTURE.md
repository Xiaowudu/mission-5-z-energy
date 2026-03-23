# Z Energy App - Project Structure Guide

## 📁 Overview

This document explains our team's standardized folder structure. **Everyone must follow this structure** to avoid merge conflicts and maintain consistency.

## 🔧 Backend Structure (`/backend`)
```
backend/
├── .env                      # Environment variables (NEVER commit!)
├── package.json              # Dependencies
├── server.js                 # Main server entry point
└── src/
    ├── automation/tasks/     # Scheduled tasks
    ├── config/               # Configuration files
    ├── controllers/          # Request handlers
    ├── middleware/           # Express middleware
    ├── models/               # Database models
    ├── routes/               # API routes
    ├── seed/                 # Database seeding
    ├── services/             # Business logic
    ├── utils/                # Helper functions
    └── tests/                # Backend tests
```

## 💻 Frontend Structure (`/frontend`)
```
frontend/
├── index.html                # HTML entry point
├── package.json              # Dependencies
└── src/
    ├── __tests__/            # Component tests
    ├── api/                  # API client functions
    ├── components/
    │   ├── layout/           # Layout components
    │   └── ui/               # UI components
    ├── hooks/                # Custom React hooks
    ├── pages/Home/           # Page components
    ├── types/                # Type definitions
    └── utils/                # Helper functions
```

## 🎯 Where to Put New Code

### Adding a New Feature (Example: Rewards Program):

**Backend:**
- Model: `backend/src/models/Reward.js`
- Controller: `backend/src/controllers/rewardController.js`
- Service: `backend/src/services/rewardService.js`
- Routes: `backend/src/routes/rewardRoutes.js`

**Frontend:**
- API: `frontend/src/api/rewards.js`
- Types: `frontend/src/types/reward.js`
- Pages: `frontend/src/pages/Rewards/`

## ⚠️ Important Rules

### DO:
✅ Follow the folder structure exactly
✅ Name files consistently
✅ Use .env.example for templates

### DON'T:
❌ Commit .env files
❌ Commit node_modules/
❌ Create new top-level folders without team discussion

---

**Team**: Turei, Amy, Hunter, Xiaoyan  
**Mentor**: Andrew Ford
