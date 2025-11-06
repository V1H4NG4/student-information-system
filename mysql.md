CREATE SCHEMA `student-info-db` ;

USE `student-info-db`;

CREATE TABLE `user` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(100) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `full_name` VARCHAR(150) NOT NULL,
  `preferred_name` VARCHAR(100),
  `level` ENUM('super', 'operational', 'monitor') NOT NULL DEFAULT 'operational',
  `status` ENUM('active', 'suspended') NOT NULL DEFAULT 'active',
  `last_login` DATETIME DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO `user` (username, password_hash, email, full_name, preferred_name, level, status)
VALUES (
  'lordvoldermort',
  '$2a$12$ORnSS3uVhTOqtTHujCpHM.yL0zSkzN75kWuZ9OY6q38B0EpKUlhl.',
  'jayakodyvihanga63@gmail.com',
  'Vihanga Jayakody',
  'Vihanga',
  'super',
  'active'
);
//Username-Lordvoldermort Pass-IDecideMyOwnFate010128 Hashformat-Bcrypt
