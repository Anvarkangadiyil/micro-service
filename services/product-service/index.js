import cookieParser from 'cookie-parser';
import express from 'express';
import { connectDB } from './config/db.js';
import { PORT } from './config/env.js';
import { productRouter } from './routes/product.routes.js';

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// CORS handling
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'product-service' });
});

// Routes
app.use('/api/v1/products', productRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
    status: 404,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error in product-service:", err);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    status: 500,
    error: err.message,
  });
});

const port = PORT || 3002;

app.listen(port, async () => {
  await connectDB();
  console.log(`Product service listening on port ${port}`);
});