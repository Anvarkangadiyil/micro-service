import dotenv from 'dotenv';

dotenv.config({ path: process.env.NODE_ENV === 'production' ? '.env' : '.env.development.local' });

export const PORT = process.env.PORT;
export const DATABASE_URL = process.env.DATABASE_URL;
export const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;
export const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET;
export const ORDER_SERVICE_URL = process.env.ORDER_SERVICE_URL;
