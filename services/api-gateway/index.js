import express from "express";
import { PORT } from "./config/env.js";
import cookieParser from "cookie-parser";
import orderRouter from "./routes/order.routes.js";
import { connectDB } from "./config/db.js";

import fs from "node:fs/promises";
import YAML from "yaml";
import { createProxy } from "./controller/proxy.controller.js";

const data = await fs.readFile("./config.yaml", "utf-8");
const config = YAML.parse(data);

if (!config) {
  console.error(
    "❌ Critical Configuration Error: DATABASE_URL environment variable is missing!",
  );
  process.exit(1);
}

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/v1/api", createProxy(config));

app.listen(PORT, () => {
    console.log(`API Gateway listening on port ${PORT}`);
});
