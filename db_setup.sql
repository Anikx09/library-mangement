-- SQL Script for MySQL Database Setup - Library Management System
-- Run this in MySQL Workbench, command line, or any database client.

-- Create database if not exists and select it
CREATE DATABASE IF NOT EXISTS lms_db;
USE lms_db;

-- Drop tables if they already exist (in reverse order of dependencies)
DROP TABLE IF EXISTS LMS_TRANSACTIONS;
DROP TABLE IF EXISTS LMS_MEMBERS;
DROP TABLE IF EXISTS LMS_BOOKS;

-- 1. Create Books Table
CREATE TABLE LMS_BOOKS (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    genre VARCHAR(100) NOT NULL,
    isbn VARCHAR(50) NOT NULL UNIQUE,
    pub_year INT NOT NULL,
    total_copies INT NOT NULL,
    available_copies INT NOT NULL,
    cover_gradient VARCHAR(255) NOT NULL
);

-- 2. Create Members Table
CREATE TABLE LMS_MEMBERS (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(50),
    join_date DATE NOT NULL,
    status VARCHAR(50) DEFAULT 'Active' CHECK (status IN ('Active', 'Suspended'))
);

-- 3. Create Transactions Table
CREATE TABLE LMS_TRANSACTIONS (
    id VARCHAR(50) PRIMARY KEY,
    book_id VARCHAR(50) NOT NULL,
    member_id VARCHAR(50) NOT NULL,
    borrow_date DATE NOT NULL,
    due_date DATE NOT NULL,
    return_date DATE,
    fine_amount DECIMAL(10,2) DEFAULT 0.00 NOT NULL,
    status VARCHAR(50) DEFAULT 'Borrowed' CHECK (status IN ('Borrowed', 'Returned')),
    CONSTRAINT fk_tx_book FOREIGN KEY (book_id) REFERENCES LMS_BOOKS(id) ON DELETE CASCADE,
    CONSTRAINT fk_tx_member FOREIGN KEY (member_id) REFERENCES LMS_MEMBERS(id) ON DELETE CASCADE
);

-- Seeding Default Mock Data

-- Seed Books
INSERT INTO LMS_BOOKS VALUES ('b1', 'Eloquent JavaScript, 3rd Edition', 'Marijn Haverbeke', 'Technology', '978-1593279509', 2018, 5, 3, 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)');
INSERT INTO LMS_BOOKS VALUES ('b2', 'Designing Data-Intensive Applications', 'Martin Kleppmann', 'Technology', '978-1449373320', 2017, 3, 2, 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)');
INSERT INTO LMS_BOOKS VALUES ('b3', 'The Hobbit', 'J.R.R. Tolkien', 'Fantasy', '978-0547928227', 2012, 4, 4, 'linear-gradient(135deg, #13547a 0%, #80d0c7 100%)');
INSERT INTO LMS_BOOKS VALUES ('b4', 'Dune', 'Frank Herbert', 'Sci-Fi', '978-0441172719', 1990, 6, 5, 'linear-gradient(135deg, #f83600 0%, #f9d423 100%)');
INSERT INTO LMS_BOOKS VALUES ('b5', 'Clean Code', 'Robert C. Martin', 'Technology', '978-0132350884', 2008, 8, 6, 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)');
INSERT INTO LMS_BOOKS VALUES ('b6', 'Atomic Habits', 'James Clear', 'Self-Help', '978-0735211292', 2018, 10, 9, 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)');
INSERT INTO LMS_BOOKS VALUES ('b7', 'Educated', 'Tara Westover', 'Biography', '978-0399590504', 2018, 3, 3, 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)');
INSERT INTO LMS_BOOKS VALUES ('b8', 'The Silent Patient', 'Alex Michaelides', 'Thriller', '978-1250301697', 2019, 5, 4, 'linear-gradient(135deg, #fdfcfb 0%, #e2d1c3 100%)');

-- Seed Members
INSERT INTO LMS_MEMBERS VALUES ('m1', 'Alex Rivera', 'alex.rivera@example.com', '+1 (555) 234-5678', '2025-01-15', 'Active');
INSERT INTO LMS_MEMBERS VALUES ('m2', 'Sarah Chen', 'sarah.chen@example.com', '+1 (555) 876-5432', '2025-02-10', 'Active');
INSERT INTO LMS_MEMBERS VALUES ('m3', 'Marcus Brody', 'marcus.brody@example.com', '+1 (555) 345-6789', '2025-03-01', 'Active');
INSERT INTO LMS_MEMBERS VALUES ('m4', 'Elena Rostova', 'elena.r@example.com', '+1 (555) 987-6543', '2025-04-12', 'Active');
INSERT INTO LMS_MEMBERS VALUES ('m5', 'Devon Miller', 'devon.m@example.com', '+1 (555) 456-7890', '2025-05-20', 'Suspended');

-- Seed Transactions (Using MySQL DATE_SUB/DATE_ADD functions for relative mock dates)
INSERT INTO LMS_TRANSACTIONS VALUES ('t1', 'b1', 'm1', DATE_SUB(CURRENT_DATE, INTERVAL 10 DAY), DATE_ADD(CURRENT_DATE, INTERVAL 4 DAY), NULL, 0, 'Borrowed');
INSERT INTO LMS_TRANSACTIONS VALUES ('t2', 'b2', 'm2', DATE_SUB(CURRENT_DATE, INTERVAL 18 DAY), DATE_SUB(CURRENT_DATE, INTERVAL 4 DAY), NULL, 2.00, 'Borrowed');
INSERT INTO LMS_TRANSACTIONS VALUES ('t3', 'b4', 'm3', DATE_SUB(CURRENT_DATE, INTERVAL 15 DAY), DATE_SUB(CURRENT_DATE, INTERVAL 1 DAY), CURRENT_DATE, 0, 'Returned');
INSERT INTO LMS_TRANSACTIONS VALUES ('t4', 'b6', 'm4', DATE_SUB(CURRENT_DATE, INTERVAL 5 DAY), DATE_ADD(CURRENT_DATE, INTERVAL 9 DAY), NULL, 0, 'Borrowed');
INSERT INTO LMS_TRANSACTIONS VALUES ('t5', 'b8', 'm1', DATE_SUB(CURRENT_DATE, INTERVAL 20 DAY), DATE_SUB(CURRENT_DATE, INTERVAL 6 DAY), DATE_SUB(CURRENT_DATE, INTERVAL 6 DAY), 0, 'Returned');
