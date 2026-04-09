# 📡 Piso Wifi Monitoring and Management System

A professional full-stack application for monitoring and managing Piso Wifi machines across multiple locations.

---

## 🚀 Quick Start (VS Code)

To open this project properly in VS Code:
1. Double-click the **`pisowifi.code-workspace`** file.
2. This will open both the Backend and Frontend as separate folders in one window.

---

## 🗄️ Database Setup (MySQL Workbench)

This project uses **MySQL**. Follow these steps to connect the database:

1. Open **MySQL Workbench**.
2. Open the **`setup.sql`** file located in the root folder.
3. Execute the entire script (**Ctrl + Shift + Enter**). This will:
   - Create the `pisowifi_db` database.
   - Create a user `admin` with password `admin1234`.
4. Check the **`backend/.env`** file. If your MySQL `root` password is different, you can update the credentials there.

---

## 🛠️ Installation & Running

### 1. Install Dependencies
Open your terminal in VS Code and run:
```bash
# For Backend
cd backend
npm install

# For Frontend
cd ../frontend
npm install
```

### 2. Run the Application
You need to start both servers:

**Terminal 1 (Backend):**
```bash
cd backend
npm start
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

---

## 🏗️ Tech Stack
- **Frontend**: React (Vite), Axios, Modern CSS
- **Backend**: Node.js, Express, Sequelize ORM
- **Database**: MySQL

## 📁 Project Structure
- `/backend`: Express server and Sequelize models.
- `/frontend`: React application with real-time API connection.
- `setup.sql`: Database initialization script.
- `ERD.txt`: Database design diagram.
- `IMPLEMENTATION_GUIDE.md`: Developer implementation details.
