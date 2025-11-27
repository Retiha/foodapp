const db = require("../config/db");

exports.getFoodItems = (req, res) => {
    db.query("SELECT * FROM food_items", (err, result) => {
        if (err) throw err;
        res.json(result);
    });
};
