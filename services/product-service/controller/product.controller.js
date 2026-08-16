import { Products } from "../models/product.models.js";

// GET /api/v1/products - retrieves all products (with optional search and category filters)
export const getAllProducts = async (req, res) => {
  try {
    const { search, category } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    if (category && category !== "all") {
      query.category = { $regex: new RegExp(`^${category}$`, "i") };
    }

    const products = await Products.find(query).sort({ _id: 1 });

    return res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      status: 200,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error("Error in getAllProducts:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong fetching products",
      status: 500,
      error: error.message,
    });
  }
};

// GET /api/v1/products/:id - retrieves a product by ID
export const getProductById = async (req, res) => {
  try {
    const productId = Number(req.params.id);
    if (isNaN(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
        status: 400,
      });
    }

    const product = await Products.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${productId} not found`,
        status: 404,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      status: 200,
      data: product,
    });
  } catch (error) {
    console.error(`Error in getProductById(${req.params.id}):`, error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong fetching the product",
      status: 500,
      error: error.message,
    });
  }
};

// POST /api/v1/products - creates a new product
export const createNewProduct = async (req, res) => {
  try {
    const { title, description, price, image, category, stock, rating } = req.body;

    if (!title || !description || price === undefined || !image) {
      return res.status(400).json({
        success: false,
        message: "Title, description, price, and image are required fields",
        status: 400,
      });
    }

    let productId = req.body._id ? Number(req.body._id) : null;
    if (!productId) {
      const highestProduct = await Products.findOne().sort({ _id: -1 });
      productId = highestProduct ? highestProduct._id + 1 : 1;
    }

    const existingProduct = await Products.findById(productId);
    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: `Product with ID ${productId} already exists`,
        status: 400,
      });
    }

    const newProduct = await Products.create({
      _id: productId,
      title,
      description,
      price: Number(price),
      image,
      category: category || "General",
      stock: stock !== undefined ? Number(stock) : 50,
      rating: rating !== undefined ? Number(rating) : 4.8,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      status: 201,
      data: newProduct,
    });
  } catch (error) {
    console.error("Error in createNewProduct:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong creating the product",
      status: 500,
      error: error.message,
    });
  }
};

// PUT /api/v1/products/:id - updates a product by ID
export const updateProductById = async (req, res) => {
  try {
    const productId = Number(req.params.id);
    if (isNaN(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
        status: 400,
      });
    }

    const updatedProduct = await Products.findByIdAndUpdate(
      productId,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${productId} not found`,
        status: 404,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      status: 200,
      data: updatedProduct,
    });
  } catch (error) {
    console.error(`Error in updateProductById(${req.params.id}):`, error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong updating the product",
      status: 500,
      error: error.message,
    });
  }
};

// DELETE /api/v1/products/:id - deletes a product by ID
export const deleteProductById = async (req, res) => {
  try {
    const productId = Number(req.params.id);
    if (isNaN(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
        status: 400,
      });
    }

    const deletedProduct = await Products.findByIdAndDelete(productId);
    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${productId} not found`,
        status: 404,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      status: 200,
      data: deletedProduct,
    });
  } catch (error) {
    console.error(`Error in deleteProductById(${req.params.id}):`, error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong deleting the product",
      status: 500,
      error: error.message,
    });
  }
};