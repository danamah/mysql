const express = require("express");
const { pool } = require("../db");

const router = express.Router();

// add Category column to Products
router.post("/products/category", async (req, res) => {
  await pool.query("ALTER TABLE Products ADD COLUMN Category VARCHAR(100)");
  res.json({ message: "Category column added to Products." });
});

// remove Category column from Products
router.delete("/products/category", async (req, res) => {
  await pool.query("ALTER TABLE Products DROP COLUMN Category");
  res.json({ message: "Category column removed from Products." });
});

// change ContactNumber to VARCHAR(15)
router.patch("/suppliers/contact-number", async (req, res) => {
  await pool.query("ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)");
  res.json({ message: "ContactNumber changed to VARCHAR(15)." });
});

// add NOT NULL constraint to ProductName
router.patch("/products/product-name-not-null", async (req, res) => {
  await pool.query("ALTER TABLE Products MODIFY ProductName VARCHAR(255) NOT NULL");
  res.json({ message: "NOT NULL constraint added to ProductName." });
});

module.exports = router;
