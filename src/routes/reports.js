const express = require("express");
const { pool } = require("../db");

const router = express.Router();

// total quantity sold for each product
router.get("/total-sold", async (req, res) => {
  const [rows] = await pool.query(`
    SELECT p.ProductID, p.ProductName, CAST(COALESCE(SUM(s.QuantitySold), 0) AS UNSIGNED) AS TotalQuantitySold
    FROM Products p
    LEFT JOIN Sales s ON s.ProductID = p.ProductID
    GROUP BY p.ProductID, p.ProductName
  `);
  res.json(rows);
});

// product(s) with the highest stock quantity
router.get("/highest-stock", async (req, res) => {
  const [rows] = await pool.query(`
    SELECT * FROM Products
    WHERE StockQuantity = (SELECT MAX(StockQuantity) FROM Products)
  `);
  res.json(rows);
});

// suppliers whose names start with 'F'
router.get("/suppliers-starting-with-f", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'");
  res.json(rows);
});

// products that have never been sold
router.get("/unsold-products", async (req, res) => {
  const [rows] = await pool.query(`
    SELECT p.*
    FROM Products p
    LEFT JOIN Sales s ON s.ProductID = p.ProductID
    WHERE s.SaleID IS NULL
  `);
  res.json(rows);
});

// all sales with product name, quantity sold and sale date
router.get("/sales-details", async (req, res) => {
  const [rows] = await pool.query(`
    SELECT s.SaleID, p.ProductName, s.QuantitySold, s.SaleDate
    FROM Sales s
    JOIN Products p ON p.ProductID = s.ProductID
  `);
  res.json(rows);
});

module.exports = router;
