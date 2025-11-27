const express = require('express');
const cors = require('cors'); // <- required
const app = express();
const PORT = 5000;

app.use(cors()); // <- important
app.use(express.json());

const foods = [
  { id: 1, name: "Pizza", price: 250 },
  { id: 2, name: "Burger", price: 150 },
  { id: 3, name: "Pasta", price: 200 },
];

app.get("/api/foods", (req, res) => {
  res.json(foods);
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
