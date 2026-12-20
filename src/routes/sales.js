const express = require("express");
const { pool } = require("../db");

const router = express.Router();

// record a sale
router.post("/", async (req, res) => {
  const { ProductID, QuantitySold, SaleDate } = req.body || {};

  if (!ProductID || !QuantitySold || !SaleDate) {
    return res
      .status(400)
      .json({ message: "ProductID, QuantitySold and SaleDate are required." });
  }

  const [result] = await pool.execute(
    "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)",
    [ProductID, QuantitySold, SaleDate]
  );

  res.status(201).json({ message: "Sale recorded successfully.", SaleID: result.insertId });
});

// get all sales
router.get("/", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM Sales");
  res.json(rows);
});

// get sales of a specific product
router.get("/product/:productId", async (req, res) => {
  const [rows] = await pool.execute("SELECT * FROM Sales WHERE ProductID = ?", [
    req.params.productId,
  ]);
  res.json(rows);
});

module.exports = router;
