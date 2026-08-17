import Orders from "../models/order.model.js";
import { UserServices } from "../services/user.services.js";
import { ProductServices } from "../services/product.services.js";

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Orders.find();
    return res.status(200).json({
      message: "Orders fetched successfully",
      status: 200,
      success: true,
      data: orders,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong",
      status: 500,
      success: false,
      error: error.message,
    });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const orderId = Number(req.params.id);
    const order = await Orders.findById(orderId);
    if (!order) {
      return res.status(404).json({
        message: "Order not found",
        status: 404,
        success: false,
      });
    }
    return res.status(200).json({
      message: "Order fetched successfully",
      status: 200,
      success: true,
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong",
      status: 500,
      success: false,
      error: error.message,
    });
  }
};

export const getOrdersByUserId = async (req, res) => {
  try {
    const userId = req.params.id;
    const orders = await Orders.find({ userId });
    return res.status(200).json({
      message: "Orders fetched successfully",
      status: 200,
      success: true,
      data: orders,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong",
      status: 500,
      success: false,
      error: error.message,
    });
  }
};

export const createNewOrder = async (req, res) => {
  try {
    const { userId, items } = req.body;

    if (!userId || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "User ID and a non-empty items array are required",
        status: 400,
        success: false,
      });
    }

    // 1. Verify user exists
    const isUserExist = await UserServices.instance.findByUserId(userId);
    if (!isUserExist) {
      return res.status(404).json({
        message: "User not found",
        status: 404,
        success: false,
      });
    }

    // 2. Verify products and compute total
    let computedTotal = 0;
    const validatedItems = [];

    for (const item of items) {
      const product = await ProductServices.instance.findProductById(item.productId);
      if (!product) {
        return res.status(400).json({
          message: `Product with ID ${item.productId} is not available`,
          status: 400,
          success: false,
        });
      }

      const itemPrice = product.price ?? item.price;
      const quantity = Number(item.quantity) || 1;
      computedTotal += itemPrice * quantity;

      validatedItems.push({
        productId: String(item.productId),
        quantity,
        price: itemPrice,
      });
    }

    // 3. Auto-generate numeric order ID if not provided
    let orderId = req.body._id ? Number(req.body._id) : null;
    if (!orderId) {
      const highestOrder = await Orders.findOne().sort({ _id: -1 });
      orderId = highestOrder ? highestOrder._id + 1 : 1;
    }

    // 4. Create order
    const newOrder = await Orders.create({
      _id: orderId,
      userId,
      items: validatedItems,
      totalAmount: req.body.totalAmount ? Number(req.body.totalAmount) : computedTotal,
      status: req.body.status || "pending",
    });

    return res.status(201).json({
      message: "Order created successfully",
      status: 201,
      success: true,
      data: newOrder,
    });
  } catch (error) {
    console.error("Error in createNewOrder:", error);
    return res.status(500).json({
      message: "Something went wrong creating the order",
      status: 500,
      success: false,
      error: error.message,
    });
  }
};

export const deleteOrderById = async (req, res) => {
  try {
    const orderId = Number(req.params.id);
    const deletedOrder = await Orders.findByIdAndDelete(orderId);
    if (!deletedOrder) {
      return res.status(404).json({
        message: "Order not found",
        status: 404,
        success: false,
      });
    }
    return res.status(200).json({
      message: "Order deleted successfully",
      status: 200,
      success: true,
      data: deletedOrder,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong",
      status: 500,
      success: false,
      error: error.message,
    });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const orderId = Number(req.params.id);
    const { status } = req.body;
    
    const validStatuses = ['pending', 'completed', 'cancelled', 'payment_failed'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
        status: 400,
        success: false,
      });
    }
    
    const order = await Orders.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );
    
    if (!order) {
      return res.status(404).json({
        message: 'Order not found',
        status: 404,
        success: false,
      });
    }
    
    return res.status(200).json({
      message: 'Order status updated successfully',
      status: 200,
      success: true,
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Something went wrong',
      status: 500,
      success: false,
      error: error.message,
    });
  }
};
