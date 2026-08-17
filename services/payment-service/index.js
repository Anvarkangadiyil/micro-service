import express from 'express';
import { PORT } from './config/env.js';
import cookieParser from 'cookie-parser';
import paymentRouter from './routes/payment.routes.js';
import webhookRouter from './routes/webhook.routes.js';
import { connectDB } from './config/db.js';

const app = express();

app.use(cookieParser());

// Webhook route needs raw body for Stripe signature verification
// Must be BEFORE express.json()
app.use('/api/v1/payments/webhook', express.raw({ type: 'application/json' }), webhookRouter);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'payment-service' });
});

app.use('/api/v1/payments', paymentRouter);

app.listen(PORT || 3005, () => {
  connectDB();
  console.log(`Payment service listening on port ${PORT || 3005}`);
});
