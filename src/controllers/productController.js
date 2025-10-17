const productModel = require('../models/productModel');

async function getProducts(req, res) {
  const products = await productModel.getAllProducts();
  res.json(products);
}

async function getProduct(req, res) {
  const { id } = req.params;
  const product = await productModel.getProductById(id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
}

module.exports = { getProducts, getProduct };
