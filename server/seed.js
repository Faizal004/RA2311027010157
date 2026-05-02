require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");
const User = require("./models/User");
const Coupon = require("./models/Coupon");

const products = [
  {
    name: "Himalayan Pink Salt Makhana",
    slug: "himalayan-pink-salt",
    description: "Light, airy lotus seeds kissed with pure Himalayan pink salt. The cleanest snack you'll ever love.",
    longDescription: "Our Himalayan Pink Salt Makhana is the purest expression of makhana's natural goodness. Each lotus seed is carefully roasted and seasoned with authentic Himalayan pink salt, rich in 84+ trace minerals. Zero artificial flavors, zero guilt.",
    price: 249,
    originalPrice: 299,
    image: "/images/himalayan_salt.png",
    images: ["/images/himalayan_salt.png"],
    category: "classic",
    flavor: "Himalayan Pink Salt",
    weight: "70g",
    rating: 4.8,
    reviews: 234,
    inStock: true,
    featured: true,
    ingredients: ["Makhana (Lotus Seeds)", "Himalayan Pink Salt", "Cold-pressed Coconut Oil"],
    nutritionPer100g: { calories: 347, protein: 9.7, carbs: 65, fat: 0.1, fiber: 14.5 },
  },
  {
    name: "Peri Peri Fire Makhana",
    slug: "peri-peri-fire",
    description: "Bold African peri-peri spice meets the lightness of roasted makhana. Dangerously addictive.",
    longDescription: "Inspired by the fiery streets of Africa, our Peri Peri Makhana is a flavor explosion. Smoky, tangy, and boldly spiced — this is not your average snack. Made with real African bird's eye chilli blend.",
    price: 269,
    originalPrice: 319,
    image: "/images/peri_peri.png",
    images: ["/images/peri_peri.png"],
    category: "spicy",
    flavor: "Peri Peri",
    weight: "70g",
    rating: 4.9,
    reviews: 412,
    inStock: true,
    featured: true,
    ingredients: ["Makhana", "Peri Peri Seasoning", "Red Chilli", "Garlic", "Lemon", "Sunflower Oil"],
    nutritionPer100g: { calories: 356, protein: 9.2, carbs: 66, fat: 2.1, fiber: 13.8 },
  },
  {
    name: "Cream & Onion Makhana",
    slug: "cream-and-onion",
    description: "The timeless cream & onion duo elevated with premium makhana crunch.",
    longDescription: "A classic reimagined — our Cream & Onion Makhana delivers the beloved savory-creamy combo you know and love, now with the wholesome goodness of lotus seeds. Great for all ages.",
    price: 249,
    originalPrice: 289,
    image: "/images/cream_onion.png",
    images: ["/images/cream_onion.png"],
    category: "classic",
    flavor: "Cream & Onion",
    weight: "70g",
    rating: 4.7,
    reviews: 298,
    inStock: true,
    featured: false,
    ingredients: ["Makhana", "Cream Powder", "Onion Powder", "Salt", "Butter"],
    nutritionPer100g: { calories: 362, protein: 8.9, carbs: 67, fat: 3.2, fiber: 13.1 },
  },
  {
    name: "Dark Chocolate Makhana",
    slug: "dark-chocolate",
    description: "72% dark cacao meets the crispy lotus seed. Indulgent yet surprisingly healthy.",
    longDescription: "Our most indulgent creation — real 72% dark chocolate coating over perfectly roasted makhana. Rich in antioxidants from cacao and minerals from makhana. Dessert and snack in one.",
    price: 299,
    originalPrice: 349,
    image: "/images/dark_chocolate.png",
    images: ["/images/dark_chocolate.png"],
    category: "sweet",
    flavor: "Dark Chocolate",
    weight: "60g",
    rating: 4.9,
    reviews: 567,
    inStock: true,
    featured: true,
    ingredients: ["Makhana", "72% Dark Chocolate", "Cocoa Powder", "Cane Sugar", "Vanilla"],
    nutritionPer100g: { calories: 412, protein: 8.1, carbs: 58, fat: 14.2, fiber: 11.5 },
  },
  {
    name: "Classic Ghee Roasted Makhana",
    slug: "ghee-roasted",
    description: "Traditional desi ghee roasted makhana with a hint of black pepper. Grandma approved.",
    longDescription: "Nothing beats the classics. Our Ghee Roasted Makhana is slow-roasted in pure A2 cow ghee with a generous pinch of freshly cracked black pepper. A taste that takes you home.",
    price: 229,
    originalPrice: 279,
    image: "/images/ghee_roasted.png",
    images: ["/images/ghee_roasted.png"],
    category: "classic",
    flavor: "Ghee Roasted",
    weight: "70g",
    rating: 4.6,
    reviews: 189,
    inStock: true,
    featured: false,
    ingredients: ["Makhana", "A2 Cow Ghee", "Black Pepper", "Rock Salt"],
    nutritionPer100g: { calories: 371, protein: 9.5, carbs: 63, fat: 4.8, fiber: 14.2 },
  },
  {
    name: "Mumbai Masala Makhana",
    slug: "mumbai-masala",
    description: "Street-style chaat masala spice mix on premium lotus seeds. The city in a bite.",
    longDescription: "Experience the vibrant flavors of Mumbai's street food culture in every bite. Our secret chaat masala blend — amchur, black salt, cumin, coriander — transforms simple makhana into a festival of flavors.",
    price: 259,
    originalPrice: 309,
    image: "/images/masala.png",
    images: ["/images/masala.png"],
    category: "spicy",
    flavor: "Mumbai Masala",
    weight: "70g",
    rating: 4.8,
    reviews: 321,
    inStock: true,
    featured: true,
    ingredients: ["Makhana", "Chaat Masala", "Amchur", "Black Salt", "Cumin", "Coriander"],
    nutritionPer100g: { calories: 354, protein: 9.3, carbs: 65, fat: 1.9, fiber: 13.9 },
  },
  {
    name: "Truffle & Sea Salt Makhana",
    slug: "truffle-sea-salt",
    description: "Fine Italian truffle oil and fleur de sel on premium lotus seeds. Pure luxury.",
    longDescription: "Our most premium offering. Black truffle oil from Umbria, Italy meets the ancient superfood from Bihar's lotus ponds. Each pack is a fine dining experience in your living room. Reserved for the discerning palate.",
    price: 399,
    originalPrice: 449,
    image: "/images/truffle.png",
    images: ["/images/truffle.png"],
    category: "premium",
    flavor: "Truffle & Sea Salt",
    weight: "50g",
    rating: 5.0,
    reviews: 143,
    inStock: true,
    featured: true,
    ingredients: ["Makhana", "Italian Black Truffle Oil", "Fleur de Sel", "White Pepper"],
    nutritionPer100g: { calories: 352, protein: 9.8, carbs: 64, fat: 1.4, fiber: 14.8 },
  },
  {
    name: "Green Chilli & Herb Makhana",
    slug: "green-chilli-herb",
    description: "Fresh green chilli, mint and coriander — garden-fresh heat in every lotus seed.",
    longDescription: "Inspired by India's love of fresh green chutneys, our Green Chilli & Herb Makhana combines real green chilli with a cooling mix of mint and coriander. A refreshing kick of heat.",
    price: 259,
    originalPrice: 299,
    image: "/images/green_chilli.png",
    images: ["/images/green_chilli.png"],
    category: "herby",
    flavor: "Green Chilli & Herb",
    weight: "70g",
    rating: 4.7,
    reviews: 176,
    inStock: true,
    featured: false,
    ingredients: ["Makhana", "Green Chilli", "Dried Mint", "Coriander", "Lime", "Sea Salt"],
    nutritionPer100g: { calories: 349, protein: 9.6, carbs: 64, fat: 0.8, fiber: 14.3 },
  },
];

const coupons = [
  { code: "AROVAA10", discountPercent: 10, minOrderAmount: 299, maxUses: 500 },
  { code: "WELCOME20", discountPercent: 20, minOrderAmount: 499, maxUses: 200 },
  { code: "TRUFFLE15", discountPercent: 15, minOrderAmount: 399, maxUses: 100 },
  { code: "FIRSTBITE", discountPercent: 25, minOrderAmount: 599, maxUses: 50 },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    // Clear existing data
    await Product.deleteMany({});
    await Coupon.deleteMany({});
    console.log("🗑️  Cleared existing products and coupons");

    // Seed products
    const insertedProducts = await Product.insertMany(products);
    console.log(`✅ Seeded ${insertedProducts.length} products`);

    // Seed coupons
    const insertedCoupons = await Coupon.insertMany(coupons);
    console.log(`✅ Seeded ${insertedCoupons.length} coupons`);

    // Create admin user if not exists
    const existingAdmin = await User.findOne({ email: "admin@arovaa.com" });
    if (!existingAdmin) {
      await User.create({
        name: "Arovaa Admin",
        email: "admin@arovaa.com",
        password: "admin@123",
        role: "admin",
      });
      console.log("✅ Admin user created: admin@arovaa.com / admin@123");
    } else {
      console.log("ℹ️  Admin user already exists");
    }

    console.log("\n🌿 Arovaa database seeded successfully!");
    console.log("📦 Products:", insertedProducts.map((p) => p.name).join(", "));
    console.log("🎟️  Coupons:", insertedCoupons.map((c) => c.code).join(", "));
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed failed:", err.message);
    process.exit(1);
  }
}

seed();
