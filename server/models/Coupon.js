const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    discountPercent: { type: Number, required: true, min: 1, max: 100 },
    minOrderAmount: { type: Number, default: 0 },
    maxUses: { type: Number, default: 100 },
    usedCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    expiresAt: { type: Date, default: null },
  },
  { timestamps: true }
);

// Check if coupon is valid
couponSchema.methods.isValid = function (orderAmount) {
  if (!this.isActive) return { valid: false, message: "Coupon is inactive" };
  if (this.usedCount >= this.maxUses) return { valid: false, message: "Coupon usage limit reached" };
  if (this.expiresAt && new Date() > this.expiresAt) return { valid: false, message: "Coupon has expired" };
  if (orderAmount < this.minOrderAmount)
    return { valid: false, message: `Minimum order amount is ₹${this.minOrderAmount}` };
  return { valid: true };
};

module.exports = mongoose.model("Coupon", couponSchema);
