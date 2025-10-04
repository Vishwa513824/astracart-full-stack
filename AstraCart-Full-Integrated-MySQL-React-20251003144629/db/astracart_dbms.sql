-- AstraCart DBMS SQL Schema and Sample Data

-- 1. User Table
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- 2. Cloth Table
CREATE TABLE cloth (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    color VARCHAR(20) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    image_url VARCHAR(255)
);

-- Sample users (note: in production, passwords must be hashed)
INSERT INTO users (username, password) VALUES
('vishwa', '$2a$10$examplehashedpassword1234567890abcd'), -- replace with real bcrypt hash
('admin', '$2a$10$examplehashedpassword0987654321abcd');

-- Sample clothes
INSERT INTO cloth (name, color, price, image_url) VALUES
('Blue Kurta', '0000FF', 799, 'https://singlecolorimage.com/get/0000FF/300x300'),
('Red Saree', 'FF0000', 1299, 'https://singlecolorimage.com/get/FF0000/300x300'),
('Green Shirt', '00FF00', 599, 'https://singlecolorimage.com/get/00FF00/300x300'),
('Black T-shirt', '000000', 399, 'https://singlecolorimage.com/get/000000/300x300');
