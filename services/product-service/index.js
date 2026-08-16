import cookieParser from 'cookie-parser';
import express from 'express';
import { connectDB } from './config/db.js';
import { PORT } from './config/env.js';
import { productRouter } from './routes/product.routes.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/api/v1/products',productRouter)


app.listen(PORT, async () => {
    await connectDB()
    console.log("Product service listening on port "+ PORT);
});