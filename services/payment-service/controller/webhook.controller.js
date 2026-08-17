import Stripe from 'stripe';
import { STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET } from '../config/env.js';
import Payment from '../models/payment.model.js';
import OrderService from '../services/order.services.js';

const stripe = new Stripe(STRIPE_SECRET_KEY);

export const handleStripeWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error(`Webhook Error: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      case 'payment_intent.succeeded': {
        const paymentIntentSucceeded = event.data.object;
        const paymentSucceeded = await Payment.findOneAndUpdate(
          { stripePaymentIntentId: paymentIntentSucceeded.id },
          { status: 'succeeded' },
          { new: true }
        );
        if (paymentSucceeded && paymentSucceeded.orderId) {
          await OrderService.updateOrderStatus(paymentSucceeded.orderId, 'completed');
        }
        break;
      }
      case 'payment_intent.payment_failed': {
        const paymentIntentFailed = event.data.object;
        const paymentFailed = await Payment.findOneAndUpdate(
          { stripePaymentIntentId: paymentIntentFailed.id },
          { status: 'failed' },
          { new: true }
        );
        if (paymentFailed && paymentFailed.orderId) {
          await OrderService.updateOrderStatus(paymentFailed.orderId, 'payment_failed');
        }
        break;
      }
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.status(200).json({ received: true });
  } catch (error) {
    console.error('Error handling webhook event:', error);
    res.status(500).json({ success: false, message: 'Internal server error processing webhook' });
  }
};
