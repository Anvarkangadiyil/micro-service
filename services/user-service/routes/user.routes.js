import { Router } from "express";
import {
  getAllUsers,
  getUserById,
  createNewUser,
  updateUserById,
  deleteUserById,
  addProductToWishlist,
  confirmOrderFromWishlist,
} from "../controller/user.controller.js";

export const userRouter = Router();

// GET /users - retrieves all users from the database
userRouter.get("/users", getAllUsers);

// GET /user/:id - retrieves a user by ID
userRouter.get("/user/:id", getUserById);

// POST /user - creates a new user in the database
userRouter.post("/user", createNewUser);

// PUT /user/:id - updates a user by ID
userRouter.put("/user/:id", updateUserById);

// DELETE /user/:id - deletes a user by ID
userRouter.delete("/user/:id", deleteUserById);

// POST /user/wishlist/:userId/:productId - adds a product to the wishlist of the specified user
userRouter.post("/user/wishlist/:userId/:productId", addProductToWishlist);

// POST /user/order/:userId - confirms the order for the products in the wishlist of the specified user
userRouter.post("/user/order/:userId", confirmOrderFromWishlist);
