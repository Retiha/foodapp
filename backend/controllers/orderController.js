const db = require("../config/db");

exports.placeOrder = (req, res) => {
    const { items, total } = req.body;

    db.query(
        "INSERT INTO orders (items, total) VALUES (?, ?)",
        [JSON.stringify(items), total],
        (err) => {
            if (err) throw err;
            res.json({ message: "Order placed!" });
        }
    );
};

exports.getOrders = (req, res) => {
    db.query("SELECT * FROM orders", (err, result) => {
        if (err) throw err;
        res.json(result);
    });
};
