import express from 'express';
import cookieParser from 'cookie-parser';
import { PORT } from './config/env.js';
import { connectDB } from './config/db.js';
import { userRouter } from './routes/user.routes.js';

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/', userRouter);

app.listen(PORT, async () => {
    console.log(`User service listening on port ${PORT}`);
    await connectDB();
});