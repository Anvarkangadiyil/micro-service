import { Router } from "express";
import { Products } from "../models/product.models.js";



//GET /products - retrieves all products from the database
const getAllProducts = async (req, res) => {
  try {
    const products = await Products.find();
    res.send({
      message: "Products fetched successfully",
      status: 200,
      success: true,
      data: products,
    });
  } catch (error) {
    res.send({
      message: "Something went wrong",
      status: 500,
      success: false,
    });
  }
};

//GET /product/:id - retrieves a product by ID
const getProductById = async (req, res) => {
  try {
    const productId = Number(req.params.id);
    const product = await Products.findById(productId);
    res.send({
      message: "Product fetched successfully",
      status: 200,
      success: true,
      data: product,
    });
  } catch (error) {
    res.send({
      message: "Something went wrong",
      status: 500,
      success: false,
    });
  }
};

//POST /product - creates a new product in the database

const createNewProduct = async (req, res) => {
  try {
    const newProduct = await Products.create(req.body);
    res.send({
      message: "Product created successfully",
      status: 200,
      success: true,
      data: newProduct,
    });
  } catch (error) {
    res.send({
      message: "Something went wrong",
      status: 500,
      success: false,
    });
  }
};

//PUT /product/:id - updates a product by ID

const updateProductById = async (req, res) => {
  try {
    const productId = Number(req.params.id);
    const updatedProduct = await Products.findByIdAndUpdate(
      productId,
      req.body,
    );
    res.send({
      message: "Product updated successfully",
      status: 200,
      success: true,
      data: updatedProduct,
    });
  } catch (error) {
    res.send({
      message: "Something went wrong",
      status: 500,
      success: false,
    });
  }
};

//DELETE /product/:id - deletes a product by ID

const deleteProductById = async (req, res) => {
  try {
    const productId = Number(req.params.id);
    const deletedProduct = await Products.findByIdAndDelete(productId);
    res.send({
      message: "Product deleted successfully",
      status: 200,
      success: true,
      data: deletedProduct,
    });
  } catch (error) {
    res.send({
      message: "Something went wrong",
      status: 500,
      success: false,
    });
  }
};

export {
  getAllProducts,
  getProductById,
  createNewProduct,
  updateProductById,
  deleteProductById,
};