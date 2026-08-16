import { Router } from "express";
import { createNewProduct, deleteProductById, getAllProducts, getProductById, updateProductById } from "../controller/product.controller.js";

export const productRouter = Router();

//GET /products - retrieves all products from the database
productRouter.get("/", getAllProducts);

//GET /product/:id - retrieves a product by ID
productRouter.get("/:id", getProductById);

//POST /product - creates a new product in the database
productRouter.post("/", createNewProduct);

//PUT /product/:id - updates a product by ID
productRouter.put("/:id", updateProductById);

//DELETE /product/:id - deletes a product by ID
productRouter.delete("/:id", deleteProductById);