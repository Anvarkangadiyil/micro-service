import mongoose from "mongoose";
import { DATABASE_URL } from "./config/env.js";
import { Products } from "./models/product.models.js";

const sampleProducts = [
  {
    _id: 1,
    title: "Minimalist Leather Backpack",
    description: "Handcrafted from full-grain Italian leather. Features padded laptop compartment (up to 15\"), water-resistant lining, and solid brass hardware designed to age gracefully over decades.",
    price: 285.00,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    category: "Bags",
    stock: 25,
    rating: 4.9,
  },
  {
    _id: 2,
    title: "Wireless Over-Ear Studio Headphones",
    description: "Precision engineered 40mm beryllium drivers delivering balanced audiophile sound. Active noise cancellation with 35 hours battery life and ultra-soft memory foam ear cushions.",
    price: 349.00,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    category: "Audio",
    stock: 40,
    rating: 4.8,
  },
  {
    _id: 3,
    title: "Analog Chronograph Watch",
    description: "Japanese quartz movement encased in 316L stainless steel with scratch-resistant sapphire crystal glass. Paired with an interchangeable vegetable-tanned leather strap.",
    price: 220.00,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    category: "Accessories",
    stock: 18,
    rating: 4.7,
  },
  {
    _id: 4,
    title: "Ceramic Pour-Over Coffee Set",
    description: "Artisan matte ceramic dripper and server set. Designed for optimal heat retention and extraction flow rate, bringing out rich flavor profiles in specialty single-origin coffees.",
    price: 78.00,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    category: "Living",
    stock: 50,
    rating: 4.9,
  },
  {
    _id: 5,
    title: "Mechanical Tenkeyless Keyboard",
    description: "CNC machined aluminum case with hot-swappable tactile switches, per-key RGB backlighting, custom PBT dye-sub keycaps, and detachable braided USB-C cable.",
    price: 165.00,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    category: "Electronics",
    stock: 32,
    rating: 4.8,
  },
  {
    _id: 6,
    title: "Pure Linen Throw Blanket",
    description: "Woven from 100% European flax linen, stone-washed for maximum softness and a relaxed drape. Breathable, hypoallergenic, and naturally thermoregulating for all seasons.",
    price: 110.00,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80",
    category: "Living",
    stock: 15,
    rating: 4.6,
  },
  {
    _id: 7,
    title: "Titanium Polarized Sunglasses",
    description: "Ultra-lightweight Japanese titanium frame with polarized CR-39 lenses offering 100% UVA/UVB protection and anti-reflective interior coating.",
    price: 195.00,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
    category: "Accessories",
    stock: 22,
    rating: 4.7,
  },
  {
    _id: 8,
    title: "Insulated Matte Steel Tumbler",
    description: "Double-wall vacuum insulation keeps beverages cold for 24 hours or piping hot for 12 hours. BPA-free leakproof lid with ceramic interior lining preventing metallic taste.",
    price: 42.00,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=800&q=80",
    category: "Living",
    stock: 60,
    rating: 4.9,
  }
];

const seedProducts = async () => {
  try {
    const connStr = DATABASE_URL || "mongodb://localhost:27017/product-db";
    console.log(`Connecting to database at ${connStr}...`);
    await mongoose.connect(connStr);
    console.log("Connected to MongoDB.");

    await Products.deleteMany({});
    console.log("Cleared existing products.");

    const created = await Products.insertMany(sampleProducts);
    console.log(`Successfully seeded ${created.length} products!`);

    await mongoose.disconnect();
    console.log("Disconnected from MongoDB.");
    process.exit(0);
  } catch (error) {
    console.error("Failed to seed product database:", error);
    process.exit(1);
  }
};

seedProducts();
