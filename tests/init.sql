CREATE TABLE IF NOT EXISTS users (
    userId INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    roll VARCHAR(50),
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    department VARCHAR(100)
);

INSERT INTO users (
    name, roll, email, password, department
)
VALUES (
    'Test Student',
    'TEST001',
    'student@example.test',
    'test-password',
    'Computer Science'
);
