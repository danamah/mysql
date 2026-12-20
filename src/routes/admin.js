const express = require("express");
const mysql = require("mysql2/promise");
const { pool, DB_NAME } = require("../db");

const router = express.Router();

const ADMIN_KEY = process.env.ADMIN_KEY || "admin-secret";
const MANAGER_PASSWORD = process.env.STORE_MANAGER_PASSWORD || "Manager@123";

const db = mysql.escapeId(DB_NAME);
const manager = "'store_manager'@'localhost'";

// only requests with the right admin key can reach these endpoints
router.use((req, res, next) => {
  if (req.get("x-admin-key") !== ADMIN_KEY) {
    return res.status(403).json({ message: "Forbidden." });
  }
  next();
});

// create store_manager and grant SELECT, INSERT, UPDATE on all tables
router.post("/store-manager", async (req, res) => {
  await pool.query(`CREATE USER IF NOT EXISTS ${manager} IDENTIFIED BY ?`, [MANAGER_PASSWORD]);
  await pool.query(`GRANT SELECT, INSERT, UPDATE ON ${db}.* TO ${manager}`);
  res.status(201).json({ message: "store_manager created with SELECT, INSERT, UPDATE." });
});

// revoke UPDATE
router.post("/store-manager/revoke-update", async (req, res) => {
  await pool.query(`REVOKE UPDATE ON ${db}.* FROM ${manager}`);
  res.json({ message: "UPDATE permission revoked from store_manager." });
});

// grant DELETE only on the Sales table
router.post("/store-manager/grant-delete-sales", async (req, res) => {
  await pool.query(`GRANT DELETE ON ${db}.Sales TO ${manager}`);
  res.json({ message: "DELETE permission granted on Sales table." });
});

// show the current permissions
router.get("/store-manager/grants", async (req, res) => {
  const [rows] = await pool.query(`SHOW GRANTS FOR ${manager}`);
  res.json(
    rows.map((r) => Object.values(r)[0].replace(/ IDENTIFIED BY PASSWORD '[^']*'/, ""))
  );
});

module.exports = router;
