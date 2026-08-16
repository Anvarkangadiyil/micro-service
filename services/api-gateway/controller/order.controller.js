import Orders from "../models/order.model.js";
import { UserServices } from "../services/user.services.js";

export const getAllOrders = async (req, res) => {
    try {
        const orders = await Orders.find();
        res.send({
            message: "Orders fetched successfully",
            status: 200,
            success: true,
            data: orders,
        });
    } catch {
        res.send({
            message: "Something went wrong",
            status: 500,
            success: false,
        });
    }
};

export const getOrderById = async (req, res) => {
    try {
        const orderId = Number(req.params.id);
        const order = await Orders.findById(orderId);
        res.send({
            message: "Order fetched successfully",
            status: 200,
            success: true,
            data: order,
        })
    } catch (error) {
        res.send({
            message: "Something went wrong",
            status: 500,
            success: false,
        });
    }
};

export const getOrdersByUserId = async (req, res) => {
    try {
        const userId = req.params.id;
        const orders = await Orders.find({ userId });
        res.send({
            message: "Orders fetched successfully",
            status: 200,
            success: true,
            data: orders,
        });

    } catch (error) {
        res.send(
            {
                message: "Something went wrong",
                status: 500,
                success: false,
            }
        )

    }
};

export const createNewOrder = async (req, res) => {
    try {
        const userId = req.body.userId;
        const isUserExist = await UserServices.instance.findByUserId(userId);
        if (!isUserExist) {
            return res.status(404).send({
                message: "User not found",
                status: 404,
                success: false,
            });
        }
        const newOrder = await Orders.create(req.body);
        res.send({
            message: "Order created successfully",
            status: 200,
            success: true,
            data: newOrder,
        });
    } catch (error) {
        res.send({
            message: "Something went wrong",
            status: 500,
            success: false
        })

    }
};

export const deleteOrderById = async (req, res) => {
    try {
        const orderId = Number(req.params.id);
        const deletedOrder = await Orders.findByIdAndDelete(orderId);
        res.send({
            message: "Order deleted successfully",
            status: 200,
            success: true,
            data: deletedOrder
        })
    } catch (error) {
        res.send({
            message: "Something went wrong",
            status: 500,
            success: false
        })
    }
};
