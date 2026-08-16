import express from 'express';
import {PORT} from './config/env.js'
import cookieParser from 'cookie-parser';
import orderRouter from './routes/order.routes.js';
import { connectDB } from './config/db.js';


const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/v1/orders',orderRouter)


app.listen(PORT, () => {
    connectDB()
    console.log(PORT)
    console.log("Product service listening on port 3000");
});