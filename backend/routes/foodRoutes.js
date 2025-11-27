const express = require("express");
const fs = require("fs");
const router = express.Router();
const path = "./data/foods.json";

// GET all foods
router.get("/", (req, res) => {
  const foods = JSON.parse(fs.readFileSync(path, "utf8"));
  res.json(foods);
});

// POST new food
router.post("/", (req, res) => {
  const foods = JSON.parse(fs.readFileSync(path, "utf8"));
  const newFood = { id: foods.length + 1, ...req.body };
  foods.push(newFood);
  fs.writeFileSync(path, JSON.stringify(foods, null, 2));
  res.status(201).json(newFood);
});

module.exports = router;
