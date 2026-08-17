import express from "express";
import { PORT } from "./config/env.js";
import cookieParser from "cookie-parser";
import fs from "node:fs/promises";
import YAML from "yaml";
import { createProxy } from "./controller/proxy.controller.js";

let config;
try {
  const data = await fs.readFile("./config.yaml", "utf-8");
  config = YAML.parse(data);
} catch (err) {
  console.error("Could not load config.yaml, using defaults:", err.message);
  config = {
    services: [
      {
        name: "user-service",
        target: process.env.USER_SERVICE_URL || "http://user-service:3003",
        routes: [{ path: "/api/v1/auth", public: true }, { path: "/api/v1/users", public: false }, { path: "/api/v1/user", public: false }],
      },
      {
        name: "product-service",
        target: process.env.PRODUCT_SERVICE_URL || "http://product-service:3002",
        routes: [{ path: "/api/v1/products", public: true }],
      },
      {
        name: "order-service",
        target: process.env.ORDER_SERVICE_URL || "http://order-service:3001",
        routes: [{ path: "/api/v1/orders", public: false }],
      },
      {
        name: "payment-service",
        target: process.env.PAYMENT_SERVICE_URL || "http://payment-service:3005",
        routes: [{ path: "/api/v1/payments", public: false }],
      },
    ],
  };
}

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "healthy", service: "api-gateway" });
});

// Proxy handler for all microservice routes
app.use(createProxy(config));

app.listen(PORT || 3004, () => {
  console.log(`API Gateway listening on port ${PORT || 3004}`);
});
