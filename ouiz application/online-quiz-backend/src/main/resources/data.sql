-- ============================================================
-- Online Quiz Application - Sample Data
-- Run AFTER Spring Boot creates the tables (ddl-auto=update)
-- ============================================================

-- Clear existing data (safe order respecting FK constraints)
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE user_answers;
TRUNCATE TABLE quiz_attempts;
TRUNCATE TABLE questions;
TRUNCATE TABLE quizzes;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

-- -------------------------------------------------------
-- Users
-- Passwords are BCrypt hashes:
--   admin123 -> $2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi
--   user123  -> $2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi
-- -------------------------------------------------------
INSERT INTO users (name, email, password, role) VALUES
('Admin User',  'admin@gmail.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', 'ADMIN'),
('John Doe',    'user@gmail.com',  '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'USER');

-- -------------------------------------------------------
-- Quizzes  (created_by = 1 = admin)
-- -------------------------------------------------------
INSERT INTO quizzes (title, description, duration, created_by) VALUES
('Java Basics',         'Test your knowledge of core Java concepts.',             15, 1),
('Spring Boot Quiz',    'Questions about Spring Boot framework fundamentals.',    20, 1),
('Data Structures',     'Fundamental data structures and algorithms.',            25, 1),
('Web Development',     'HTML, CSS, and JavaScript fundamentals.',                10, 1);

-- -------------------------------------------------------
-- Questions for Quiz 1 – Java Basics
-- -------------------------------------------------------
INSERT INTO questions (quiz_id, question_text, option_a, option_b, option_c, option_d, correct_answer) VALUES
(1, 'Which keyword is used to create a class in Java?',
    'class', 'Class', 'define', 'struct', 'A'),

(1, 'What is the default value of an int variable in Java?',
    '1', 'null', '0', 'undefined', 'C'),

(1, 'Which of these is NOT a primitive data type in Java?',
    'int', 'boolean', 'String', 'char', 'C'),

(1, 'What does JVM stand for?',
    'Java Virtual Machine', 'Java Verified Module', 'Java Variable Method', 'Just Virtual Machine', 'A'),

(1, 'Which method is the entry point of a Java program?',
    'start()', 'run()', 'main()', 'init()', 'C');

-- -------------------------------------------------------
-- Questions for Quiz 2 – Spring Boot Quiz
-- -------------------------------------------------------
INSERT INTO questions (quiz_id, question_text, option_a, option_b, option_c, option_d, correct_answer) VALUES
(2, 'Which annotation marks a class as a Spring Boot application?',
    '@SpringApplication', '@SpringBootApplication', '@EnableBoot', '@SpringConfig', 'B'),

(2, 'Which annotation is used to create a REST controller?',
    '@Controller', '@Service', '@RestController', '@Component', 'C'),

(2, 'What does JPA stand for?',
    'Java Persistence API', 'Java Programming API', 'Java Platform Application', 'Java Process API', 'A'),

(2, 'Which annotation maps HTTP GET requests?',
    '@PostMapping', '@PutMapping', '@GetMapping', '@RequestMapping', 'C'),

(2, 'Spring Security uses which encoding for passwords by default?',
    'MD5', 'SHA-1', 'BCrypt', 'AES', 'C');

-- -------------------------------------------------------
-- Questions for Quiz 3 – Data Structures
-- -------------------------------------------------------
INSERT INTO questions (quiz_id, question_text, option_a, option_b, option_c, option_d, correct_answer) VALUES
(3, 'Which data structure uses LIFO order?',
    'Queue', 'Stack', 'Array', 'LinkedList', 'B'),

(3, 'What is the time complexity of binary search?',
    'O(n)', 'O(n^2)', 'O(log n)', 'O(1)', 'C'),

(3, 'Which structure allows duplicate keys?',
    'HashMap', 'TreeSet', 'HashSet', 'LinkedList', 'D'),

(3, 'A complete binary tree with n leaves has how many nodes?',
    'n-1', 'n', '2n-1', '2n', 'C'),

(3, 'Which sorting algorithm has the best worst-case complexity?',
    'Bubble Sort', 'Merge Sort', 'Quick Sort', 'Selection Sort', 'B');

-- -------------------------------------------------------
-- Questions for Quiz 4 – Web Development
-- -------------------------------------------------------
INSERT INTO questions (quiz_id, question_text, option_a, option_b, option_c, option_d, correct_answer) VALUES
(4, 'What does HTML stand for?',
    'Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Language', 'Home Tool Markup Language', 'A'),

(4, 'Which CSS property changes text color?',
    'font-color', 'text-color', 'color', 'foreground', 'C'),

(4, 'Which HTML tag creates a hyperlink?',
    '<link>', '<href>', '<a>', '<url>', 'C'),

(4, 'What does DOM stand for?',
    'Document Object Model', 'Data Object Model', 'Document Oriented Model', 'Dynamic Object Management', 'A'),

(4, 'Which JavaScript method selects an element by its ID?',
    'getElement()', 'getElementById()', 'selectById()', 'queryId()', 'B');
