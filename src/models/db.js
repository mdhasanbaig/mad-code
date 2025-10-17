const { Low } = require('lowdb');
const { JSONFile } = require('lowdb/node'); // Important for CommonJS
const path = require('path');
const fs = require('fs');

const file = path.join(__dirname, '../../data/db.json');
const dir = path.dirname(file);

// Create folders/files if missing
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
if (!fs.existsSync(file)) fs.writeFileSync(file, JSON.stringify({ products: [], orders: [] }, null, 2));

// Create adapter and pass **default data**
const adapter = new JSONFile(file);
const db = new Low(adapter, { products: [], orders: [] }); // ✅ provide default data here

async function initDB() {
  await db.read();
  // if db.data is null/undefined, assign default
  db.data ||= { products: [], orders: [] };
  await db.write();
}

module.exports = { db, initDB };
