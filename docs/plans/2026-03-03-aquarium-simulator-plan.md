# Aquarium Simulator Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build an Advanced Web-Based IoT Aquarium Simulator & AI Risk Predictor using React, Vite, Node.js, Express, and Gemini API.

**Architecture:** A monolithic-style monorepo structure initially (or separate frontend/backend folders). Frontend is React+Vite, using Recharts for data viz and Tailwind CSS for styling. Backend is an Express server functioning as an API gateway to the Gemini GenAI model.

**Tech Stack:** React, Vite, Tailwind CSS, Recharts, Framer Motion, Node.js, Express, Google Gemini API, Bun (Package Manager).

---

### Task 1: Project Setup & Scaffolding with Bun

**Files:**
- Create: `frontend/package.json`
- Create: `backend/package.json`

**Step 1: Scaffold Frontend**
Run: `bun create vite frontend --template react`
Expected: Creates Vite React frontend.

**Step 2: Scaffold Backend**
Run: `mkdir backend && cd backend && bun init -y`
Expected: Creates basic Node.js project.

**Step 3: Install Dependencies**
Frontend: `cd frontend && bun install && bun add tailwindcss postcss autoprefixer framer-motion recharts lucide-react && bunx tailwindcss init -p`
Backend: `cd backend && bun add express cors dotenv @google/generative-ai`

**Step 4: Commit Setup**
```bash
git add .
git commit -m "chore: initial project scaffolding with bun"
```

### Task 2: Backend API Gateway Setup

**Files:**
- Create: `backend/.env`
- Create: `backend/server.js`

**Step 1: Implement Express Server & Gemini Integration**
Write a basic Express server in `backend/server.js` with a POST `/api/analyze` endpoint that formats the JSON payload into a prompt for Gemini API and returns the strict JSON contract defined in the PRD.

**Step 2: Run Backend**
Run: `cd backend && bun run server.js`
Expected: Server starts on port 3001.

### Task 3: Frontend Base UI & Tailwind Setup

**Files:**
- Modify: `frontend/index.css`
- Modify: `frontend/tailwind.config.js`
- Modify: `frontend/src/App.jsx`

**Step 1: Configure Tailwind**
Update `tailwind.config.js` to define custom colors (water/nature theme) and configure fonts (Nunito/Quicksand).

**Step 2: Implement Layout Skeleton**
Create a responsive grid layout in `App.jsx` (Left: Simulator Panel, Center: Dashboard, Right/Bottom: AI Panel).

### Task 4: Implement Simulator Control Panel

**Files:**
- Create: `frontend/src/components/ControlPanel.jsx`
- Create: `frontend/src/components/CustomSlider.jsx`

**Step 1: Build Interactive Sliders**
Implement sliders for Temperature, pH, DO, Ammonia, TDS, and Salinity (conditional based on water type toggle) using standard input type="range" styled with Tailwind. State managed in `App.jsx`.

### Task 5: Implement Visualization Dashboard

**Files:**
- Create: `frontend/src/components/GaugeMeter.jsx`
- Create: `frontend/src/components/TrendChart.jsx`

**Step 1: Build Gauges & Charts**
Use Recharts for minimalist line chart. Use SVG for custom semi-circle gauge meters to show Current Status (Safe, Warning, Critical) based on simple thresholds or AI response.

### Task 6: AI Assistant Panel & Integration

**Files:**
- Create: `frontend/src/components/AIPanel.jsx`

**Step 1: Connect Frontend to Backend**
Use `useEffect` or button trigger to send the simulator state to `http://localhost:3001/api/analyze`. Display the Executive Summary and Action Checklist returned by the AI in `AIPanel.jsx` using Framer Motion for smooth text reveal.
