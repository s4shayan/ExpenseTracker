# ExpenseTracker

A comprehensive expense tracking ecosystem consisting of a Django-based backend API, a React web frontend, and an Expo-powered mobile application.

## Project Structure

The project is divided into three main components:

- **`ExpenseAPI/`**: A Django REST Framework backend for managing expenses, categories, and balances.
- **`reactui/`**: A modern web interface built with React for desktop browser access.
- **`MobileApp/`**: A cross-platform mobile application built with Expo (React Native) for tracking expenses on the go.

---

## 🚀 Components & Setup

### 1. Backend API (`ExpenseAPI`)
The core service that handles data storage and business logic.
- **Tech Stack**: Python, Django, Django REST Framework, SQLite.
- **Setup**:
    ```bash
    cd ExpenseAPI/_ExpAPI
    # Create and activate a virtual environment
    python -m venv expenv
    source expenv/bin/activate  # On Windows: .\expenv\Scripts\activate
    # Install dependencies
    pip install django djangorestframework
    # Run migrations
    python manage.py migrate
    # Start the server
    python manage.py runserver
    ```

### 2. Web Frontend (`reactui`)
A responsive dashboard for managing your finances.
- **Tech Stack**: React, React Router.
- **Setup**:
    ```bash
    cd reactui
    npm install
    npm start
    ```

### 3. Mobile App (`MobileApp`)
A mobile-first experience for quick expense entry.
- **Tech Stack**: Expo, React Native, TypeScript.
- **Setup**:
    ```bash
    cd MobileApp
    npm install
    npx expo start
    ```

---

## 🛠 Features
- **Centralized API**: Unified backend serving both Web and Mobile clients.
- **Cross-Platform**: Access your data via browser or your smartphone.
- **Real-time Balance**: (Inferred) Track your net balance across different categories.

## 📄 License
This project is for educational/personal use. Please check individual component directories for specific license details.
