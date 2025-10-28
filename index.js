const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());

const products = [];

app.get("/products", (req, res) => {
  res.json(products);
});

app.post("/products", (req, res) => {
  const product = req.body;
  product.id = products.length + 1;
  products.push(product);

  res.json(product);
});

app.listen(port, () => {
  console.log(`server started on port ${port} `);
});
