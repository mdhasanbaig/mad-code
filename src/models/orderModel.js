const { db } = require('./db');

async function getAllOrders() {
  await db.read();
  return db.data.orders;
}

async function getOrderById(id) {
  await db.read();
  return db.data.orders.find(o => o.id === id);
}

async function createOrder(order) {
  await db.read();
  db.data.orders.push(order);
  await db.write();
  return order;
}

async function updateOrderStatus(id, status) {
  await db.read();
  const order = db.data.orders.find(o => o.id === id);
  if (!order) return null;
  order.status = status;
  await db.write();
  return order;
}

module.exports = { getAllOrders, getOrderById, createOrder, updateOrderStatus };
