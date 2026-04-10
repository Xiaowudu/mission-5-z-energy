# Mission 5, Phase 2, Z Energy Station Finder + AI Assistant

This project is a Z Energy website experience built to help users find a Z petrol station near them, based on fuel needs and station features (for example: food, car wash).

The project also includes AI-powered pages that extend the experience with a Z-branded assistant.

<img src="screenshots/desktop.jpg" width = 600>

<img src="screenshots/mobile.jpg" height=300>
<img src="screenshots/mobile2.jpg" height =300>
<img src="screenshots/direction.jpg" height = 300>

## What this site does

Station finder flow:
1. From the homepage, click Find your Z Station
2. On the search page, choose fuel type and station features
3. Search to open the map page
4. Stations appear as pins on a Google Map
5. Click a station to view station details

AI features:
- AI Chat page: `http://localhost:5173/ai/chat`
- Road Trip Brief page: `http://localhost:5173/ai/brief`

## What you need installed (so it will run)

You need these installed before you clone and run the repo.

1. Git
Git is what lets you download a GitHub repository to your computer.

Install Git:
- Windows: install “Git for Windows”
- Mac: install Xcode Command Line Tools (or install Git via Homebrew)

Check Git is installed:
```bash
git --version
```

2. Node.js (version 18 or newer)
Node is required to run the backend server and the frontend dev server. npm is included with Node.

Install Node:
- Install Node.js LTS (recommended)

Check Node and npm are installed:
```bash
node -v
npm -v
```

3. MongoDB
MongoDB is used by the backend (and the repo includes seeded station data).

You can use either:
- a local MongoDB install, or
- MongoDB Atlas (cloud)

If you are using local MongoDB, make sure it is running before you start the backend.

4. API keys
This project uses external APIs:
- Google Maps API key (for the map and pins)
- Gemini AI API key (for the AI pages)

If you do not add the API keys, the site may still load but the map and AI features will not work.

## Clone the project

Open a terminal and run:

```bash
git clone https://github.com/MR-2026-FT-Feb-L5ADV/mission-5-phase-2-t4-turei-amy-hunter-xiaoyan.git
cd mission-5-phase-2-t4-turei-amy-hunter-xiaoyan
```

## Install the project packages

This repo has two separate Node projects, so you must install packages twice.

Backend packages:
```bash
cd backend
npm install
```

Frontend packages (open a new terminal window/tab):
```bash
cd frontend
npm install
```

## Add environment variables

This repo needs two `.env` files. They are not included in GitHub.

1. Create `backend/.env`

Example:
```env
MONGO_URI=mongodb://localhost:27017/mission5
AI_API_KEY=YOUR_AI_KEY_HERE
AI_MODEL=gemini-3-flash-preview
PORT=5010
```

2. Create `frontend/.env`

Example:
```env
VITE_API_URL=http://localhost:5010/api
VITE_GOOGLE_MAPS_API_KEY=YOUR_GOOGLE_MAPS_API_KEY
```

You may also need a Google Maps key depending on how the map was implemented in the frontend. If the map is not loading, check the codebase for the required env var name and add it to `frontend/.env`.

## Seed data to MongoDB

```
cd backend
node ./src/seed/Cli.js seed
```

## Run the project

You need two terminals open.

Terminal 1 (backend):
```bash
cd backend
npm start
```

Backend should run on:
- `http://localhost:5010`

Terminal 2 (frontend):
```bash
cd frontend
npm run dev
```

Frontend should run on:
- `http://localhost:5173`

## Pages to test

Station finder:
- Start at: `http://localhost:5173`
- Go through: Find your Z Station -> Search -> Map -> Station details

AI pages:
- AI Chat: `http://localhost:5173/ai/chat`
- Road Trip Brief: `http://localhost:5173/ai/brief`

## Troubleshooting

1. “git: command not found”
Git is not installed. Install Git, then close and re-open your terminal.

2. “node: command not found” or “npm: command not found”
Node.js is not installed. Install Node.js LTS (version 18+), then close and re-open your terminal.

3. You ran `npm install` but it still fails
Make sure you are inside the correct folder:
- `backend/` for backend install
- `frontend/` for frontend install

4. Frontend opens, but the map is blank or shows an error
Common causes:
- missing Google Maps API key
- key exists but is restricted incorrectly in Google Cloud
- wrong env var name (check the code for what it expects)

5. AI pages load but do not respond
Common causes:
- backend is not running on `http://localhost:5010`
- `frontend/.env` has the wrong `VITE_API_URL`
- `backend/.env` is missing `AI_API_KEY`
- the AI key is invalid or expired
- AI model 'Service Unavailable' (Change another gemini ai model in .env)

6. Backend fails to start because MongoDB is not running
Start MongoDB locally, or update `MONGO_URI` to a working MongoDB Atlas connection string.

7. “EADDRINUSE” or “port already in use”
Another program is already using port 5010 or 5173.
Stop the other program, or change the port and restart.
