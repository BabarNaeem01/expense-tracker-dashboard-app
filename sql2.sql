CREATE DATABASE IF NOT EXISTS assignment3_app4;
USE assignment3_app4;

CREATE TABLE IF NOT EXISTS transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type ENUM('income', 'expense') NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  category VARCHAR(80) NOT NULL,
  date DATE NOT NULL
);

INSERT INTO transactions (type, amount, category, date) VALUES
('income', 2500.00, 'Salary', '2026-04-01'),
('expense', 220.50, 'Groceries', '2026-04-02'),
('expense', 80.00, 'Transport', '2026-04-02'),
('income', 150.00, 'Freelance', '2026-04-03');
