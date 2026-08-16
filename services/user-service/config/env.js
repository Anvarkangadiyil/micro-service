import {config} from 'dotenv'


const environment = process.env.NODE_ENV || 'development';

config({
    path: environment === 'development' ? '.env.development.local' : '.env'
})

export const { PORT, DATABASE_URL, PRODUCT_SERVICE_URL, ORDER_SERVICE_URL } = process.env