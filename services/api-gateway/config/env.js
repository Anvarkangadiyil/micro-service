import {config} from 'dotenv';

const environment = process.env.NODE_ENV || 'development';

config({
    path: environment === 'development' ? '.env.development.local' : '.env'
});

export const { PORT, DATABASE_URL, PRODUCT_SERVICE_URL, ORDER_SERVICE_URL, USER_SERVICE_URL } = process.env;

if (!DATABASE_URL) {
    console.error("❌ Critical Configuration Error: DATABASE_URL environment variable is missing!");
    process.exit(1);
}