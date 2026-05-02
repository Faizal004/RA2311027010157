const Coupon = require("../models/Coupon");

// @POST /api/coupons/validate
const validateCoupon = async (req, res, next) => {
  try {
    const { code, orderAmount } = req.body;

    const coupon = await Coupon.findOne({ code: code.toUpperCase() });
    if (!coupon) return res.status(404).json({ message: "Invalid coupon code" });

    const validity = coupon.isValid(Number(orderAmount) || 0);
    if (!validity.valid) return res.status(400).json({ message: validity.message });

    const discountAmount = Math.round((orderAmount * coupon.discountPercent) / 100);
    res.json({
      success: true,
      coupon: {
        code: coupon.code,
        discountPercent: coupon.discountPercent,
        discountAmount,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @POST /api/coupons (admin)
const createCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.create(req.body);
    res.status(201).json({ success: true, coupon });
  } catch (error) {
    next(error);
  }
};

// @GET /api/coupons (admin)
const getAllCoupons = async (req, res, next) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    res.json({ success: true, coupons });
  } catch (error) {
    next(error);
  }
};

// @DELETE /api/coupons/:id (admin)
const deleteCoupon = async (req, res, next) => {
  try {
    await Coupon.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Coupon deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = { validateCoupon, createCoupon, getAllCoupons, deleteCoupon };
