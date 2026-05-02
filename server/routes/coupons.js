const express = require("express");
const router = express.Router();
const { validateCoupon, createCoupon, getAllCoupons, deleteCoupon } = require("../controllers/couponController");
const { protect } = require("../middleware/auth");
const { adminOnly } = require("../middleware/admin");

router.post("/validate", protect, validateCoupon);
router.get("/", protect, adminOnly, getAllCoupons);
router.post("/", protect, adminOnly, createCoupon);
router.delete("/:id", protect, adminOnly, deleteCoupon);

module.exports = router;
