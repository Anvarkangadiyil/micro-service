import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const MONGO_HOST = process.env.MONGO_HOST || "localhost";

const mongoURI = {
  user: `mongodb://${MONGO_HOST}:27017/user-db`,
  product: `mongodb://${MONGO_HOST}:27017/product-db`,
  order: `mongodb://${MONGO_HOST}:27017/order-db`
};

// Define inline schemas to avoid dependency issues
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "customer" },
  wishlist: [{ type: String }]
}, { timestamps: true });

const sessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  token: { type: String, required: true },
  userAgent: { type: String, default: "Unknown Device" },
  ipAddress: { type: String, default: "127.0.0.1" },
  isValid: { type: Boolean, default: true },
  expiresAt: { type: Date, required: true }
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  _id: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true }
});

const orderSchema = new mongoose.Schema({
  _id: { type: Number, required: true },
  userId: { type: String, required: true },
  items: [
    {
      productId: { type: String, required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true }
    }
  ],
  totalAmount: { type: Number, required: true, default: 0 },
  status: { type: String, enum: ["pending", "completed", "cancelled"], required: true, default: "pending" }
});

const seedData = async () => {
  console.log("Starting database seeding...");

  // 1. Seed User DB
  const userConn = await mongoose.createConnection(mongoURI.user).asPromise();
  console.log("Connected to user-db");
  const User = userConn.model("User", userSchema);
  const Session = userConn.model("Session", sessionSchema);
  await User.deleteMany({});
  await Session.deleteMany({});
  console.log("Cleared users and sessions collections");

  const hashedPassword = await bcrypt.hash("password123", 10);

  const users = await User.create([
    {
      _id: new mongoose.Types.ObjectId("60d21b4667d0d8992e610c85"),
      name: "Alice Smith",
      email: "alice@example.com",
      password: hashedPassword,
      role: "customer",
      wishlist: ["1", "2"]
    },
    {
      _id: new mongoose.Types.ObjectId("60d21b4667d0d8992e610c86"),
      name: "Bob Jones",
      email: "bob@example.com",
      password: hashedPassword,
      role: "admin",
      wishlist: ["2"]
    }
  ]);
  console.log(`Seeded ${users.length} users successfully (password: password123)`);
  await userConn.close();

  // 2. Seed Product DB
  const productConn = await mongoose.createConnection(mongoURI.product).asPromise();
  console.log("Connected to product-db");
  const Product = productConn.model("Product", productSchema);
  await Product.deleteMany({});
  console.log("Cleared products collection");
  const products = await Product.create([
    {
      _id: 1,
      title: "Minimalist Leather Backpack",
      description: "Handcrafted from full-grain Italian leather with padded laptop compartment.",
      price: 285.00,
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80"
    },
    {
      _id: 2,
      title: "Wireless Over-Ear Studio Headphones",
      description: "Noise-cancelling audiophile headphones with 35h battery life.",
      price: 349.00,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
    },
    {
      _id: 3,
      title: "Analog Chronograph Watch",
      description: "Sapphire crystal face with interchangeable vegetable-tanned leather strap.",
      price: 220.00,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
    },
    {
      _id: 4,
      title: "Ceramic Pour-Over Coffee Set",
      description: "Artisan matte ceramic dripper and server set for specialty brews.",
      price: 78.00,
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80"
    }
  ]);
  console.log(`Seeded ${products.length} products successfully`);
  await productConn.close();

  // 3. Seed Order DB
  const orderConn = await mongoose.createConnection(mongoURI.order).asPromise();
  console.log("Connected to order-db");
  const Order = orderConn.model("Order", orderSchema);
  await Order.deleteMany({});
  console.log("Cleared orders collection");
  const orders = await Order.create([
    {
      _id: 1,
      userId: "60d21b4667d0d8992e610c85",
      items: [
        { productId: "1", quantity: 1, price: 999.99 },
        { productId: "2", quantity: 1, price: 699.99 }
      ],
      totalAmount: 1699.98,
      status: "completed"
    },
    {
      _id: 2,
      userId: "60d21b4667d0d8992e610c86",
      items: [
        { productId: "2", quantity: 1, price: 699.99 }
      ],
      totalAmount: 699.99,
      status: "pending"
    }
  ]);
  console.log(`Seeded ${orders.length} orders successfully`);
  await orderConn.close();

  console.log("Database seeding completed!");
};

seedData().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
