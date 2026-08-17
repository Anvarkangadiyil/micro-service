import { Router } from "express";
import { createNewOrder, deleteOrderById, getAllOrders, getOrderById, getOrdersByUserId, updateOrderStatus } from "../controller/order.controller.js";

const orderRouter = Router();

//GET /orders - retrieves all orders from the database
orderRouter.get("/", getAllOrders)

//GET /order/:id - retrieves an order by ID
orderRouter.get("/:id", getOrderById)

//GET /orders/user/:userId - retrieves all orders for the specified user
orderRouter.get("/user/:id", getOrdersByUserId)

//POST /order - creates a new order in the database
orderRouter.post("/", createNewOrder)

//DELETE /order/:id - deletes an order by ID
orderRouter.delete("/:id", deleteOrderById)

//PATCH /order/:id/status - updates an order status by ID
orderRouter.patch("/:id/status", updateOrderStatus)

export default orderRouter
