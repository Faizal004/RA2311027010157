const express = require("express");
const router = express.Router();
const { getCart, addToCart, updateQty, removeFromCart, clearCart } = require("../controllers/cartController");
const { protect } = require("../middleware/auth");

router.use(protect); // All cart routes require auth

router.get("/", getCart);
router.post("/add", addToCart);
router.put("/update", updateQty);
router.delete("/remove/:productId", removeFromCart);
router.delete("/clear", clearCart);

module.exports = router;
