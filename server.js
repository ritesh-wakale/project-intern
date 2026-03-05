const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Product = require("./models/Product");

const app = express();

app.use(cors());
app.use(express.json());



mongoose.connect("mongodb://127.0.0.1:27017/productdb")
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));



app.post("/products", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.send(product);
});



app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.send(products);
});



app.put("/products/:id", async (req, res) => {
  const updated = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.send(updated);
});



app.delete("/products/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});