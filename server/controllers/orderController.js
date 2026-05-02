const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Coupon = require("../models/Coupon");

// @POST /api/orders
const placeOrder = async (req, res, next) => {
  try {
    const { shippingAddress, couponCode } = req.body;

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Your cart is empty" });
    }

    const subtotal = cart.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    let discount = 0;
    let validCoupon = "";

    // Validate coupon if provided
    if (couponCode) {
      const coupon = await Coupon.findOne({ code: couponCode.toUpperCase() });
      if (coupon) {
        const validity = coupon.isValid(subtotal);
        if (validity.valid) {
          discount = Math.round((subtotal * coupon.discountPercent) / 100);
          validCoupon = coupon.code;
          coupon.usedCount += 1;
          await coupon.save();
        }
      }
    }

    const shippingCharge = subtotal - discount >= 499 ? 0 : 49;
    const total = subtotal - discount + shippingCharge;

    const order = await Order.create({
      user: req.user._id,
      items: cart.items,
      shippingAddress,
      subtotal,
      discount,
      couponCode: validCoupon,
      shippingCharge,
      total,
    });

    // Clear cart after order
    cart.items = [];
    cart.couponCode = "";
    cart.discount = 0;
    await cart.save();

    res.status(201).json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

// @GET /api/orders/my
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

// @GET /api/orders (admin)
const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    next(error);
  }
};

// @PUT /api/orders/:id/status (admin)
const updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

module.exports = { placeOrder, getMyOrders, getAllOrders, updateStatus };
