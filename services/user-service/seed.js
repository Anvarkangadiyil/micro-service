import mongoose from "mongoose";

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
  wishlist: [{ type: String }]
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
  await User.deleteMany({});
  console.log("Cleared users collection");
  const users = await User.create([
    {
      _id: "60d21b4667d0d8992e610c85",
      name: "Alice Smith",
      email: "alice@example.com",
      wishlist: ["1", "2"]
    },
    {
      _id: "60d21b4667d0d8992e610c86",
      name: "Bob Jones",
      email: "bob@example.com",
      wishlist: ["2"]
    }
  ]);
  console.log(`Seeded ${users.length} users successfully`);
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
      title: "Laptop",
      description: "High performance dev laptop",
      price: 999.99,
      image: "laptop.png"
    },
    {
      _id: 2,
      title: "Smartphone",
      description: "Latest generation smartphone",
      price: 699.99,
      image: "phone.png"
    },
    {
      _id: 3,
      title: "Wireless Headphones",
      description: "Noise-cancelling over-ear headphones",
      price: 199.99,
      image: "headphones.png"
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
