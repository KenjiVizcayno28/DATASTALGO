# E-Commerce Platform

A full-stack e-commerce application built with Django REST Framework (backend) and React with Redux (frontend).

## Table of Contents

- [Project Overview](#project-overview)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Project Setup](#project-setup)
- [Running the Project](#running-the-project)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Loading Sample Data](#loading-sample-data)
- [Troubleshooting](#troubleshooting)

## Project Overview

This is a full-stack e-commerce platform with:
- **Backend**: Django REST API for product management, user authentication, and product details
- **Frontend**: React-based UI with Redux state management for displaying products and user interactions
- **Database**: SQLite for data persistence
- **Authentication**: JWT-based user authentication

## Technology Stack

### Backend
- Python 3.x
- Django 6.0
- Django REST Framework
- djangorestframework-simplejwt (JWT authentication)
- sqlite3

### Frontend
- React 19.2.0
- Redux & React-Redux
- React Router v7
- Axios (HTTP client)
- Bootstrap 5 (UI framework)
- React-Bootstrap (Bootstrap components for React)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Python 3.x** - [Download](https://www.python.org/downloads/)
- **Node.js & npm** - [Download](https://nodejs.org/)
- **Git** (optional)

## Project Setup

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment (optional but recommended):**
   ```bash
   python -m venv venv
   # On Windows
   venv\Scripts\activate
   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install Python dependencies:**
   ```bash
   pip install django djangorestframework djangorestframework-simplejwt pillow
   ```

4. **Run migrations:**
   ```bash
   python manage.py migrate
   ```

5. **Load sample products (required):**
   ```bash
   python manage.py load_products
   ```

   This command populates the database with sample products from `base/products.py`. If this command fails, you may need to create the management command first.

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install Node dependencies:**
   ```bash
   npm install
   ```

## Running the Project

You'll need **two terminal windows** - one for the backend and one for the frontend.

### Terminal 1: Start the Backend

```bash
cd backend
python manage.py runserver
```

The backend API will be available at `http://127.0.0.1:8000`

**Expected output:**
```
Starting development server at http://127.0.0.1:8000/
Quit the server with CONTROL-C.
```

### Terminal 2: Start the Frontend

```bash
cd frontend
npm start
```

The React app will open automatically at `http://localhost:3000` in your browser.

**Expected output:**
```
On Your Network: http://<your-ip>:3000
```

## Project Structure

```
.
├── backend/
│   ├── manage.py                 # Django management script
│   ├── db.sqlite3                # SQLite database
│   ├── backend/                  # Django project settings
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   └── base/                     # Django app
│       ├── models.py             # Product model
│       ├── views.py              # API views
│       ├── serializers.py        # DRF serializers
│       ├── urls.py               # API routes
│       ├── products.py           # Sample product data
│       ├── admin.py              # Django admin config
│       └── management/commands/
│           └── load_products.py  # Command to load sample data
│
└── frontend/
    ├── package.json
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js                # Main React component
    │   ├── store.js              # Redux store configuration
    │   ├── index.js              # React entry point
    │   ├── screens/              # Page components
    │   │   ├── HomeScreen.jsx
    │   │   ├── LoginScreen.jsx
    │   │   └── ProductScreen.jsx
    │   ├── component/            # Reusable components
    │   │   ├── Header.jsx
    │   │   ├── Footer.jsx
    │   │   ├── Product.jsx
    │   │   ├── Loader.jsx
    │   │   ├── Message.jsx
    │   │   └── Rating.jsx
    │   ├── actions/              # Redux actions
    │   │   ├── productActions.js
    │   │   └── userActions.js
    │   ├── reducers/             # Redux reducers
    │   │   ├── productReducers.js
    │   │   └── userReducers.js
    │   └── constants/            # Redux action types
    │       ├── productConstants.js
    │       └── userConstants.js
    └── css/
```

## API Endpoints

### Products
- `GET /api/products/` - Get all products
- `GET /api/products/<id>/` - Get a specific product

### Authentication
- `POST /api/users/login/` - User login (returns JWT token)
- `GET /api/users/profile/` - Get logged-in user profile

### Admin
- `GET /api/` - Get available routes (Admin only)

### Example API Calls

**Get all products:**
```bash
curl http://127.0.0.1:8000/api/products/
```

**Get a specific product:**
```bash
curl http://127.0.0.1:8000/api/products/1/
```

## Loading Sample Data

The project comes with sample product data in `backend/base/products.py`. To load this data into the database:

```bash
cd backend
python manage.py load_products
```

This command will:
1. Clear any existing products in the database
2. Load all products from `products.py`
3. Display a success message with the number of products loaded

If you encounter issues with the `load_products` command, ensure:
- You've run migrations: `python manage.py migrate`
- The command file exists at `backend/base/management/commands/load_products.py`

## Troubleshooting

### Products Not Showing

**Problem:** `/api/products/` returns an empty list or 404 error

**Solutions:**
1. Ensure the backend is running: `python manage.py runserver`
2. Load sample products: `python manage.py load_products`
3. Check the database exists: Look for `db.sqlite3` in the `backend/` folder
4. Run migrations: `python manage.py migrate`

### Frontend Can't Connect to Backend

**Problem:** Error like "Failed to fetch products" or connection refused

**Solutions:**
1. Ensure backend is running on `http://127.0.0.1:8000`
2. Check that the API URL in `frontend/src/actions/productActions.js` is correct
3. Check browser console (F12) for CORS or network errors
4. Ensure both backend and frontend are running in separate terminals

### Port Already in Use

**Problem:** "Address already in use" error

**Solutions:**
```bash
# For backend (Django default: 8000)
python manage.py runserver 8001

# For frontend (React default: 3000)
PORT=3001 npm start
```

### Module Not Found Errors

**Backend:**
```bash
pip install django djangorestframework djangorestframework-simplejwt pillow
```

**Frontend:**
```bash
npm install
```

### Redux State Mutation Warning

This issue has been fixed. The error payload in `productActions.js` now only stores serializable error messages, not the entire error object.

## Development Workflow

1. **Make changes to backend**: Save and Django auto-reloads
2. **Make changes to frontend**: React auto-reloads on file save
3. **Test API manually**: Use curl, Postman, or the browser
4. **Check Redux state**: Install [Redux DevTools Extension](https://github.com/reduxjs/redux-devtools-extension) for Chrome/Firefox

## Notes

- Default backend URL: `http://127.0.0.1:8000`
- Default frontend URL: `http://localhost:3000`
- Database: SQLite (db.sqlite3) - auto-created on first migration
- Sample images referenced in products are placeholders and should be added to `frontend/public/images/`
