const express = require("express");
const { pool } = require("../db");

const router = express.Router();

// create supplier
router.post("/", async (req, res) => {
  const { SupplierName, ContactNumber } = req.body || {};

  if (!SupplierName) {
    return res.status(400).json({ message: "SupplierName is required." });
  }

  const [result] = await pool.execute(
    "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
    [SupplierName, ContactNumber ?? null]
  );

  res.status(201).json({ message: "Supplier created successfully.", SupplierID: result.insertId });
});

// get all suppliers
router.get("/", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM Suppliers");
  res.json(rows);
});

// update supplier
router.put("/:id", async (req, res) => {
  const allowed = ["SupplierName", "ContactNumber"];
  const fields = allowed.filter((f) => req.body?.[f] !== undefined);

  if (fields.length === 0) {
    return res.status(400).json({ message: "Nothing to update." });
  }

  const setClause = fields.map((f) => `${f} = ?`).join(", ");
  const values = fields.map((f) => req.body[f]);

  const [result] = await pool.execute(
    `UPDATE Suppliers SET ${setClause} WHERE SupplierID = ?`,
    [...values, req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "Supplier not found." });
  }
  res.json({ message: "Supplier updated successfully." });
});

// delete supplier
router.delete("/:id", async (req, res) => {
  const [result] = await pool.execute("DELETE FROM Suppliers WHERE SupplierID = ?", [
    req.params.id,
  ]);

  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "Supplier not found." });
  }
  res.json({ message: "Supplier deleted successfully." });
});

module.exports = router;
