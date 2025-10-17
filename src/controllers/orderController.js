const { nanoid } = require('nanoid');
const orderModel = require('../models/orderModel');
const productModel = require('../models/productModel');

async function getOrders(req, res) {
  const orders = await orderModel.getAllOrders();
  res.json(orders);
}

async function getOrder(req, res) {
  const { id } = req.params;
  const order = await orderModel.getOrderById(id);
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json(order);
}

async function createOrder(req, res) {
  const { customerName, items } = req.body;

  if (!customerName || !Array.isArray(items) || items.length === 0)
    return res.status(400).json({ error: "Invalid order data" });

  for (const item of items) {
    const product = await productModel.getProductById(item.productId);
    if (!product || product.stock < item.quantity)
      return res.status(400).json({ error: `Product ${item.productId} unavailable or insufficient stock` });
  }

  for (const item of items) await productModel.updateStock(item.productId, item.quantity);

  const newOrder = {
    id: nanoid(),
    customerName,
    items,
    status: "pending",
    createdAt: new Date().toISOString()
  };

  await orderModel.createOrder(newOrder);
  res.status(201).json(newOrder);
}

async function updateStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body;

  const validStatuses = ["pending", "shipped", "delivered", "cancelled"];
  if (!validStatuses.includes(status))
    return res.status(400).json({ error: "Invalid status value" });

  const updated = await orderModel.updateOrderStatus(id, status);
  if (!updated) return res.status(404).json({ error: "Order not found" });

  res.json(updated);
}

module.exports = { getOrders, getOrder, createOrder, updateStatus };
