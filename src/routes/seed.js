const express = require("express");
const { pool } = require("../db");

const router = express.Router();

// insert the initial data (safe to call more than once)
router.post("/", async (req, res) => {
  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();

    // a) supplier
    let [rows] = await conn.execute(
      "SELECT SupplierID FROM Suppliers WHERE SupplierName = ?",
      ["FreshFoods"]
    );
    let supplierId;
    if (rows.length) {
      supplierId = rows[0].SupplierID;
    } else {
      const [r] = await conn.execute(
        "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
        ["FreshFoods", "01001234567"]
      );
      supplierId = r.insertId;
    }

    // b) products
    const products = [
      ["Milk", 15.0, 50],
      ["Bread", 10.0, 30],
      ["Eggs", 20.0, 40],
    ];
    const ids = {};
    for (const [name, price, stock] of products) {
      [rows] = await conn.execute(
        "SELECT ProductID FROM Products WHERE ProductName = ? AND SupplierID = ?",
        [name, supplierId]
      );
      if (rows.length) {
        ids[name] = rows[0].ProductID;
      } else {
        const [r] = await conn.execute(
          "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
          [name, price, stock, supplierId]
        );
        ids[name] = r.insertId;
      }
    }

    // c) sale of 2 units of Milk on 2025-05-20
    [rows] = await conn.execute(
      "SELECT SaleID FROM Sales WHERE ProductID = ? AND QuantitySold = 2 AND SaleDate = ?",
      [ids.Milk, "2025-05-20"]
    );
    if (rows.length === 0) {
      await conn.execute(
        "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)",
        [ids.Milk, 2, "2025-05-20"]
      );
    }

    await conn.commit();
    res.status(201).json({ message: "Initial data inserted successfully." });
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
});

module.exports = router;
