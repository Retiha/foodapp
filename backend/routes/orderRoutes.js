const express = require("express");
const fs = require("fs");
const router = express.Router();
const path = "./data/orders.json";

// GET all orders
router.get("/", (req, res) => {
  const orders = JSON.parse(fs.readFileSync(path, "utf8"));
  res.json(orders);
});

// POST new order
router.post("/", (req, res) => {
  const orders = JSON.parse(fs.readFileSync(path, "utf8"));
  const newOrder = { id: orders.length + 1, ...req.body, status: "pending" };
  orders.push(newOrder);
  fs.writeFileSync(path, JSON.stringify(orders, null, 2));
  res.status(201).json(newOrder);
});

module.exports = router;
