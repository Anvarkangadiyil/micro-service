import express from 'express';
import { createPaymentIntent, getPaymentByOrderId } from '../controller/payment.controller.js';

const router = express.Router();

router.post('/', createPaymentIntent);
router.get('/:orderId', getPaymentByOrderId);

export default router;
