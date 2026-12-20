const express = require("express");
const { init } = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/products", require("./routes/products"));
app.use("/suppliers", require("./routes/suppliers"));
app.use("/sales", require("./routes/sales"));
app.use("/db", require("./routes/alter"));
app.use("/seed", require("./routes/seed"));
app.use("/reports", require("./routes/reports"));
app.use("/admin", require("./routes/admin"));

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

// map common MySQL errors to clean responses
app.use((err, req, res, next) => {
  const map = {
    ER_NO_REFERENCED_ROW_2: [400, "Referenced supplier/product does not exist."],
    ER_ROW_IS_REFERENCED_2: [409, "Cannot delete: other records depend on this row."],
    ER_DUP_FIELDNAME: [409, "Column already exists."],
    ER_CANT_DROP_FIELD_OR_KEY: [409, "Column does not exist."],
    ER_BAD_NULL_ERROR: [400, "A required field is null."],
    ER_INVALID_USE_OF_NULL: [409, "Column contains NULL values."],
    ER_TRUNCATED_WRONG_VALUE: [400, "Invalid value."],
    ER_WRONG_VALUE: [400, "Invalid value."],
  };

  if (err.code in map) {
    const [status, message] = map[err.code];
    return res.status(status).json({ message });
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON body." });
  }

  console.error(err);
  res.status(500).json({ message: "Something went wrong." });
});

init()
  .then(() => {
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Database setup failed:", err.message);
    process.exit(1);
  });
