const express = require("express");
const router = express.Router();
const { placeOrder, getMyOrders, getAllOrders, updateStatus } = require("../controllers/orderController");
const { protect } = require("../middleware/auth");
const { adminOnly } = require("../middleware/admin");

router.post("/", protect, placeOrder);
router.get("/my", protect, getMyOrders);
router.get("/", protect, adminOnly, getAllOrders);
router.put("/:id/status", protect, adminOnly, updateStatus);

module.exports = router;
