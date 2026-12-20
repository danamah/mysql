-- 14) create store_manager and grant SELECT, INSERT, UPDATE on all tables
CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY 'Manager@123';
GRANT SELECT, INSERT, UPDATE ON store_db.* TO 'store_manager'@'localhost';

-- 15) revoke UPDATE
REVOKE UPDATE ON store_db.* FROM 'store_manager'@'localhost';

-- 16) grant DELETE only on the Sales table
GRANT DELETE ON store_db.Sales TO 'store_manager'@'localhost';

SHOW GRANTS FOR 'store_manager'@'localhost';
