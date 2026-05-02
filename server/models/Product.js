const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    longDescription: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number, default: 0 },
    image: { type: String, required: true },
    images: [{ type: String }],
    category: {
      type: String,
      enum: ["classic", "spicy", "sweet", "herby", "premium"],
      default: "classic",
    },
    flavor: { type: String, required: true },
    weight: { type: String, default: "70g" },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    reviews: { type: Number, default: 0 },
    inStock: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    ingredients: [{ type: String }],
    nutritionPer100g: {
      calories: { type: Number, default: 347 },
      protein: { type: Number, default: 9.7 },
      carbs: { type: Number, default: 65 },
      fat: { type: Number, default: 0.1 },
      fiber: { type: Number, default: 14.5 },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
