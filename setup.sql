-- SQL Script to set up the database for PisoWifi Monitoring and Management System
-- Open this in MySQL Workbench and run it (Ctrl + Shift + Enter)

-- 1. Create the Database
CREATE DATABASE IF NOT EXISTS pisowifi_db;

-- 2. Create the User (If it doesn't exist)
-- Replace 'admin1234' with your preferred password if you change it in the .env file
CREATE USER IF NOT EXISTS 'admin'@'localhost' IDENTIFIED BY 'admin1234';

-- 3. Grant Permissions to the User
GRANT ALL PRIVILEGES ON pisowifi_db.* TO 'admin'@'localhost';

-- 4. Apply the changes
FLUSH PRIVILEGES;

USE pisowifi_db;

-- 5. Create Tables (Matching Sequelize Models in server.js)

-- Admins Table
CREATE TABLE IF NOT EXISTS Admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    contact_number VARCHAR(255),
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Locations Table
CREATE TABLE IF NOT EXISTS Locations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255),
    city VARCHAR(255),
    dateInstalled DATE,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- PisowifiMachines Table
CREATE TABLE IF NOT EXISTS PisowifiMachines (
    id INT AUTO_INCREMENT PRIMARY KEY,
    machine_name VARCHAR(255) NOT NULL,
    ip_address VARCHAR(255),
    status VARCHAR(255),
    installation_date DATE,
    location_id INT,
    admin_id INT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (location_id) REFERENCES Locations(id) ON DELETE SET NULL,
    FOREIGN KEY (admin_id) REFERENCES Admins(id) ON DELETE SET NULL
);

-- Transactions Table
CREATE TABLE IF NOT EXISTS Transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    time_start DATETIME,
    time_end DATETIME,
    amount FLOAT,
    date DATE,
    machine_id INT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (machine_id) REFERENCES PisowifiMachines(id) ON DELETE CASCADE
);

-- MonitoringLogs Table
CREATE TABLE IF NOT EXISTS MonitoringLogs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    status VARCHAR(255),
    data_usage FLOAT,
    active_users INT,
    date_record DATE,
    machine_id INT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (machine_id) REFERENCES PisowifiMachines(id) ON DELETE CASCADE
);
