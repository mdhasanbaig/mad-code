const { db } = require('./db');

async function getAllProducts() {
  await db.read();
  return db.data.products;
}

async function getProductById(id) {
  await db.read();
  return db.data.products.find(p => p.id === id);
}

async function updateStock(id, quantity) {
  await db.read();
  const product = db.data.products.find(p => p.id === id);
  if (!product || product.stock < quantity) return null;
  product.stock -= quantity;
  await db.write();
  return product;
}

module.exports = { getAllProducts, getProductById, updateStock };
