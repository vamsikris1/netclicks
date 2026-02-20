# NetClicks

A production-ready, Netflix-style web application built with the MERN stack.

## Live Demo / Repository
[https://github.com/vamsikris1/netclicks](https://github.com/vamsikris1/netclicks)

## Features
- **Authentication**: Signup and Login with JWT and Zod validation.
- **Dashboard**: Movie search with debounce and OMDb API integration.
- **UI/UX**: Netflix-inspired dark theme, responsive grid, toast notifications.
- **Protected Routes**: Secure access to dashboard.

## Setup & Installation

### Prerequisites
- Node.js (v16+)
- **MongoDB**: No installation required (Uses embedded database)!
- OMDb API Key (Provided: `c1f9d574`)

### Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server (runs on port 5000):
   ```bash
   npm start
   ```

### Frontend Setup
1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Verification
- Open `http://localhost:5173` (or port shown in terminal, e.g., `5174`).
- **Signup**: Create a new account.
- **Login**: Use credentials to log in.
- **Search**: Enter "Avengers" in the search bar.
- **Details**: Click a movie card to see details in a modal.

## Troubleshooting
- **Database**: The app uses an embedded MongoDB. It will start automatically when you run `npm start` in the backend.
- **Frontend Config**: If you see configuration errors, try running `npm install` again or ensuring `package.json` has `"type": "module"`.
- **Node Version**: Ensure Node.js v16+ (LTS recommended).