# goal-or-dare

Create your goal, set an economic dare and a deadline. If you didn’t make it, fulfill your obligations.

## Project overview

This repo contains:

- **Django REST backend** (`backend/`) to store goals and their dare details.
- **React + Vite frontend** (`frontend/`) to create and review goals.

## Backend setup

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The API will be available at `http://localhost:8000/api/goals/`.

## Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The app expects the backend at `http://localhost:8000`.

## Next steps

- Add authentication.
- Track progress updates and auto-mark overdue goals.
- Add payments integration when ready.
