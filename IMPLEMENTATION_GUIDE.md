# Implementation Guide: Piso Wifi Monitoring and Management System

This document outlines the step-by-step process for building the Piso Wifi Monitoring and Management System using a Node.js (Express) backend and a React (Vite) frontend.

## 1. Project Initialization

### 1.1 Folder Structure
Create a root directory and split it into `backend` and `frontend`.
```
/pisowifi-system
  /backend
  /frontend
```

### 1.2 Backend Setup
1. Initialize Node.js: `npm init -y` inside `/backend`.
2. Install dependencies: `npm install express cors dotenv sqlite3 sequelize`.
3. Create the entry point: `server.js`.

### 1.3 Frontend Setup
1. Initialize React with Vite: `npm create vite@latest frontend -- --template react`.
2. Install dependencies: `npm install axios react-router-dom lucide-react`.

---

## 2. Database Design & Models (Backend)

Based on the ERD, we will implement the following entities using Sequelize (ORM):
- **Admin**: Credentials and contact info.
- **Location**: Physical locations where machines are installed.
- **PisoWifi_Machine**: The hardware units.
- **Transaction**: Records of money inserted and time usage.
- **Monitoring_Log**: Health status and usage statistics of machines.

---

## 3. Backend Implementation (CRUD)

### 3.1 RESTful API Routes
Implement the following endpoints for each entity (e.g., Locations):
- `GET /api/locations` - List all locations.
- `GET /api/locations/:id` - Get specific location details.
- `POST /api/locations` - Create a new location.
- `PUT /api/locations/:id` - Update location info.
- `DELETE /api/locations/:id` - Remove a location.

### 3.2 Logic Layers
- **Models**: Define table schemas.
- **Controllers**: Handle request logic and DB operations.
- **Routes**: Define the URL structure.

---

## 4. Frontend Implementation

### 4.1 Component Structure
- **Layout**: Sidebar navigation and Header.
- **Dashboard**: Overview of total revenue, active machines, and recent logs.
- **Management Pages**:
    - Locations Management (CRUD).
    - Machine Management (CRUD).
    - Transaction History (Read-only/Delete).
    - Logs/Analytics (Read-only).

### 4.2 State Management
- Use `axios` for API calls.
- Use `useState` and `useEffect` for local component state.

---

## 5. Development Milestones

1. **Phase 1: Foundation**
   - Setup Backend server and SQLite database connection.
   - Define all models based on ERD.
2. **Phase 2: Core CRUD**
   - Build API for Locations and Machines.
   - Build React forms and tables for these entities.
3. **Phase 3: Monitoring & Transactions**
   - Implement API for recording transactions and logs.
   - Create the Dashboard visualization (Charts/Stats).
4. **Phase 4: Authentication**
   - Implement Admin login and JWT-based session management.
5. **Phase 5: Refinement**
   - Add styling (Vanilla CSS or a framework).
   - Validation and error handling.
