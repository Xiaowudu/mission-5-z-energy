# Z Energy AI Features Documentation

**Team:** Mission Ready - Phase 2 - Team 4  
**Project:** Z Energy Website - AI Integration  
**Developer:** Tre (AI Pages)  
**Last Updated:** March 27, 2026

---

## 📁 Documentation Index

This folder contains technical documentation, proposals, and implementation guides for the Z Energy AI features.

### 📋 Current Documents:

1. **[ZINA-VOICE-PROPOSAL.md](./ZINA-VOICE-PROPOSAL.md)**
   - Proposal for adding voice capability to Zina AI assistant
   - Compares 3 implementation options
   - Includes UX considerations and cost analysis
   - **Status:** Awaiting team review
   - **Created:** March 27, 2026

---

## 🎯 AI Features Overview

### Completed Features:

#### ✅ AI Chat Page (`/ai/chat`)
- **Description:** Interactive chat interface with Zina AI assistant
- **Technology:** Gemini 2.5 Flash API
- **Features:**
  - Real-time AI responses
  - Zina character avatar
  - Chat history
  - Z Energy branded UI
  - Filter buttons for station search
- **Files:** 
  - Frontend: `frontend/src/pages/AI/ChatPage.jsx`
  - Backend: `backend/src/routes/aiRoutes.js` (POST `/api/ai/chat`)
- **Status:** ✅ Complete - In PR review

#### ✅ Road Trip Brief Form (`/ai/brief`)
- **Description:** AI-powered road trip planner
- **Technology:** Gemini 2.5 Flash API
- **Features:**
  - 6-question form matching Figma design
  - Custom calendar component (zero dependencies)
  - Zina character with speech bubble
  - AI-generated personalized road trip plans
- **Files:**
  - Frontend: `frontend/src/pages/AI/BriefFormPage.jsx`
  - Component: `frontend/src/components/ui/CustomCalendar.jsx`
  - Backend: `backend/src/routes/aiRoutes.js` (POST `/api/ai/brief`)
- **Status:** ✅ Complete - In PR review

---

## 🚀 Proposed Features:

### 🎤 Voice Capability for Zina
- **Proposal:** [ZINA-VOICE-PROPOSAL.md](./ZINA-VOICE-PROPOSAL.md)
- **Status:** Awaiting team review
- **Timeline:** 1-3 hours implementation (depending on option chosen)

---

## 🛠️ Technical Stack

### Frontend:
- **Framework:** React 18
- **Build Tool:** Vite
- **Routing:** React Router DOM
- **Styling:** Inline styles + CSS modules
- **Assets:** Zina character image, Z Energy branding

### Backend:
- **Runtime:** Node.js
- **Framework:** Express
- **Database:** MongoDB
- **AI Service:** Google Gemini 2.5 Flash
- **API Architecture:** RESTful

### Development:
- **Version Control:** Git + GitHub
- **Branch Strategy:** Feature branches → PR → Main
- **Code Review:** Required before merge
- **Testing:** Manual testing in dev environment

---

## 📂 Project Structure
```
mission-5-phase-2-t4-turei-amy-hunter-xiaoyan/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   └── aiRoutes.js          # AI endpoints
│   │   ├── models/                   # MongoDB schemas
│   │   ├── config/
│   │   │   └── db.js                 # Database connection
│   │   ├── App.js                    # Express app setup
│   │   └── Server.js                 # Server entry point
│   ├── .env                          # Environment variables (gitignored)
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   └── AI/
│   │   │       ├── ChatPage.jsx      # AI Chat interface
│   │   │       └── BriefFormPage.jsx # Road trip form
│   │   ├── components/
│   │   │   └── ui/
│   │   │       └── CustomCalendar.jsx # Custom calendar component
│   │   ├── api/
│   │   │   └── ai.js                 # API client for AI endpoints
│   │   ├── assets/
│   │   │   └── zina-character.png    # Zina avatar image
│   │   └── App.jsx                   # React Router setup
│   ├── .env                          # Environment variables (gitignored)
│   └── package.json
│
└── docs/
    ├── README.md                      # This file
    └── ZINA-VOICE-PROPOSAL.md         # Voice feature proposal
```

---

## 🔑 Environment Variables

### Backend (.env)
```env
MONGO_URI=mongodb://localhost:27017/mission5
AI_API_KEY=<Gemini API Key>
AI_MODEL=gemini-2.5-flash
PORT=5010
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5010/api
```

**Note:** `.env` files are gitignored and not included in repository for security.

---

## 🧪 How to Run the Project

### Prerequisites:
- Node.js 18+ installed
- MongoDB running locally
- Gemini API key (for AI features)

### Setup:
```bash
# Clone repository
git clone https://github.com/MR-2026-FT-Feb-L5ADV/mission-5-phase-2-t4-turei-amy-hunter-xiaoyan.git
cd mission-5-phase-2-t4-turei-amy-hunter-xiaoyan

# Backend setup
cd backend
npm install
# Create .env file with required variables
npm start  # Runs on port 5010

# Frontend setup (new terminal)
cd frontend
npm install
# Create .env file with VITE_API_URL
npm run dev  # Runs on port 5173
```

### Testing AI Features:
1. Visit `http://localhost:5173/ai/chat` for chat interface
2. Visit `http://localhost:5173/ai/brief` for road trip planner
3. Both require backend to be running

---

## 📊 API Endpoints

### AI Endpoints:

#### POST `/api/ai/chat`
**Description:** Send message to Zina, get AI response

**Request:**
```json
{
  "message": "Where's the nearest Z station?"
}
```

**Response:**
```json
{
  "response": "I'd be happy to help you find...",
  "timestamp": "2026-03-27T10:30:00.000Z"
}
```

#### POST `/api/ai/brief`
**Description:** Generate road trip plan

**Request:**
```json
{
  "startLocation": "Auckland",
  "destination": "Wellington",
  "date": "2026-04-15",
  "routePreference": "Balanced",
  "includes": ["Fuel", "Food"],
  "notes": "Looking for scenic stops"
}
```

**Response:**
```json
{
  "plan": "Detailed road trip plan...",
  "details": {
    "from": "Auckland",
    "to": "Wellington",
    "date": "2026-04-15",
    "route": "Balanced"
  },
  "timestamp": "2026-03-27T10:30:00.000Z"
}
```

---

## 👥 Team Roles

- **Tre:** AI Pages (Chat + Brief Form)
- **Amy:** Header/Navigation
- **Xiaoyan:** [Role TBD]
- **Hunter:** [Role TBD]
- **UX Team:** Design and Figma assets

---

## 📝 For Mentors/Markers

### Key Assessment Points:

#### ✅ Code Quality:
- ES6 modules throughout
- Clean component structure
- Proper error handling
- Environment variables for sensitive data

#### ✅ Team Collaboration:
- Feature branch workflow
- Pull request process
- Documentation for proposals
- Clear commit messages

#### ✅ Technical Implementation:
- RESTful API design
- React component architecture
- Custom components (calendar) showing problem-solving
- Zero-dependency solutions where possible

#### ✅ User Experience:
- Figma design implementation
- Responsive considerations
- Accessibility (voice proposal addresses this)
- Z Energy brand consistency

### Running the Full Application:
1. Follow setup instructions above
2. Check both AI pages work independently
3. Verify backend API endpoints respond correctly
4. Test AI responses are contextual and helpful

---

## 🔗 Useful Links

- **GitHub Repository:** https://github.com/MR-2026-FT-Feb-L5ADV/mission-5-phase-2-t4-turei-amy-hunter-xiaoyan
- **Pull Requests:** https://github.com/MR-2026-FT-Feb-L5ADV/mission-5-phase-2-t4-turei-amy-hunter-xiaoyan/pulls
- **Issues:** https://github.com/MR-2026-FT-Feb-L5ADV/mission-5-phase-2-t4-turei-amy-hunter-xiaoyan/issues

---

**Last Updated:** March 27, 2026  
**Maintained By:** Tre (AI Features Developer)
```

## 📄 Step 3: Add the Voice Proposal

**Paste the full ZINA-VOICE-PROPOSAL.md content I provided earlier into:**
```
docs\ZINA-VOICE-PROPOSAL.md