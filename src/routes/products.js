const express = require("express");
const { pool } = require("../db");

const router = express.Router();

// create product
router.post("/", async (req, res) => {
  const { ProductName, Price, StockQuantity, SupplierID } = req.body || {};

  if (!ProductName || Price === undefined || StockQuantity === undefined || !SupplierID) {
    return res.status(400).json({
      message: "ProductName, Price, StockQuantity and SupplierID are required.",
    });
  }

  const [result] = await pool.execute(
    "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
    [ProductName, Price, StockQuantity, SupplierID]
  );

  res.status(201).json({ message: "Product created successfully.", ProductID: result.insertId });
});

// get all products
router.get("/", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM Products");
  res.json(rows);
});

// update the price of a product by its name (e.g. Bread)
router.patch("/by-name/:name/price", async (req, res) => {
  const { price } = req.body || {};

  if (price === undefined) {
    return res.status(400).json({ message: "price is required." });
  }

  const [result] = await pool.execute(
    "UPDATE Products SET Price = ? WHERE ProductName = ?",
    [price, req.params.name]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "Product not found." });
  }
  res.json({ message: `Price of ${req.params.name} updated successfully.` });
});

// delete a product by its name (e.g. Eggs)
router.delete("/by-name/:name", async (req, res) => {
  const [result] = await pool.execute("DELETE FROM Products WHERE ProductName = ?", [
    req.params.name,
  ]);

  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "Product not found." });
  }
  res.json({ message: `Product ${req.params.name} deleted successfully.` });
});

// get product by id
router.get("/:id", async (req, res) => {
  const [rows] = await pool.execute("SELECT * FROM Products WHERE ProductID = ?", [
    req.params.id,
  ]);

  if (rows.length === 0) {
    return res.status(404).json({ message: "Product not found." });
  }
  res.json(rows[0]);
});

// update product
router.put("/:id", async (req, res) => {
  const allowed = ["ProductName", "Price", "StockQuantity", "SupplierID"];
  const fields = allowed.filter((f) => req.body?.[f] !== undefined);

  if (fields.length === 0) {
    return res.status(400).json({ message: "Nothing to update." });
  }

  const setClause = fields.map((f) => `${f} = ?`).join(", ");
  const values = fields.map((f) => req.body[f]);

  const [result] = await pool.execute(
    `UPDATE Products SET ${setClause} WHERE ProductID = ?`,
    [...values, req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "Product not found." });
  }
  res.json({ message: "Product updated successfully." });
});

// delete product
router.delete("/:id", async (req, res) => {
  const [result] = await pool.execute("DELETE FROM Products WHERE ProductID = ?", [
    req.params.id,
  ]);

  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "Product not found." });
  }
  res.json({ message: "Product deleted successfully." });
});

module.exports = router;
