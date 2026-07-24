# ERP System

This is a monorepo containing the frontend and backend services for the ERP System.

## Directory Structure
- `frontend/`: Contains the Next.js frontend application.
- `backend/`: Contains the backend API service (Node.js/Express).

## Running Locally

### Frontend
Navigate to the frontend directory and start the development server:
```bash
cd frontend
npm install
npm run dev
```

### Backend
Navigate to the backend directory, install the Python requirements, and start the Uvicorn server:
```bash
cd backend
pip install -r requirements.txt
uvicorn src.main:app --reload
```
