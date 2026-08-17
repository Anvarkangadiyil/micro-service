import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  _id: {
    type: Number,
    required: true,
  },
  userId: {
    type: String,
    required: true,
    trim: true,
  },
  items: [
    {
      productId: { type: String, required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true },
    },
  ],
  totalAmount:{
    type:Number,
    required:true,
    default:0
  },
  status:{
    type:String,
    enum:["pending","completed","cancelled","payment_failed"],
    required:true,
    default:"pending"
  }
});

const Orders = mongoose.model("Order", orderSchema);

export default Orders;
