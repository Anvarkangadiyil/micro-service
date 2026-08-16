import Users from "../models/user.model.js";
import { PRODUCT_SERVICE_URL, ORDER_SERVICE_URL } from "../config/env.js";

// GET /users - retrieves all users from the database
export const getAllUsers = async (req, res) => {
  try {
    const users = await Users.find();
    res.send({
      message: "Users fetched successfully",
      status: 200,
      success: true,
      data: users,
    });
  } catch (error) {
    res.status(500).send({
      message: "Something went wrong",
      status: 500,
      success: false,
      error: error.message
    });
  }
};

// GET /user/:id - retrieves a user by ID
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await Users.findById(id);
    if (!user) {
      return res.status(404).send({
        message: "User not found",
        status: 404,
        success: false,
      });
    }
    res.send({
      message: "User fetched successfully",
      status: 200,
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).send({
      message: "Something went wrong",
      status: 500,
      success: false,
      error: error.message
    });
  }
};

// POST /user - creates a new user in the database
export const createNewUser = async (req, res) => {
  try {
    const newUser = await Users.create(req.body);
    res.send({
      message: "User created successfully",
      status: 200,
      success: true,
      data: newUser,
    });
  } catch (error) {
    res.status(500).send({
      message: "Something went wrong",
      status: 500,
      success: false,
      error: error.message
    });
  }
};

// PUT /user/:id - updates a user by ID
export const updateUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedUser = await Users.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedUser) {
      return res.status(404).send({
        message: "User not found",
        status: 404,
        success: false,
      });
    }
    res.send({
      message: "User updated successfully",
      status: 200,
      success: true,
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).send({
      message: "Something went wrong",
      status: 500,
      success: false,
      error: error.message
    });
  }
};

// DELETE /user/:id - deletes a user by ID
export const deleteUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await Users.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).send({
        message: "User not found",
        status: 404,
        success: false,
      });
    }
    res.send({
      message: "User deleted successfully",
      status: 200,
      success: true,
      data: deletedUser,
    });
  } catch (error) {
    res.status(500).send({
      message: "Something went wrong",
      status: 500,
      success: false,
      error: error.message
    });
  }
};

// POST /user/wishlist/:userId/:productId - adds a product to the wishlist of the specified user
export const addProductToWishlist = async (req, res) => {
  try {
    const { userId, productId } = req.params;

    const user = await Users.findById(userId);
    if (!user) {
      return res.status(404).send({
        message: "User not found",
        status: 404,
        success: false,
      });
    }

    // Optional validation with product-service if running
    try {
      const productResponse = await fetch(`${PRODUCT_SERVICE_URL}/api/v1/products/${productId}`);
      if (productResponse.ok) {
        const productData = await productResponse.json();
        if (!productData || !productData.success || !productData.data) {
          return res.status(400).send({
            message: `Product with ID ${productId} does not exist`,
            status: 400,
            success: false,
          });
        }
      }
    } catch (e) {
      console.warn("Product service offline, skipping product verification");
    }

    // Add to wishlist if not already present
    if (!user.wishlist.includes(productId)) {
      user.wishlist.push(productId);
      await user.save();
    }

    res.send({
      message: "Product added to wishlist successfully",
      status: 200,
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).send({
      message: "Something went wrong",
      status: 500,
      success: false,
      error: error.message
    });
  }
};

// POST /user/order/:userId - confirms the order for the products in the wishlist of the specified user
export const confirmOrderFromWishlist = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await Users.findById(userId);
    if (!user) {
      return res.status(404).send({
        message: "User not found",
        status: 404,
        success: false,
      });
    }

    if (!user.wishlist || user.wishlist.length === 0) {
      return res.status(400).send({
        message: "Wishlist is empty",
        status: 400,
        success: false,
      });
    }

    const items = [];
    let totalAmount = 0;

    for (const productId of user.wishlist) {
      try {
        const productResponse = await fetch(`${PRODUCT_SERVICE_URL}/api/v1/products/${productId}`);
        if (!productResponse.ok) {
          return res.status(400).send({
            message: `Product with ID ${productId} could not be fetched from product service`,
            status: 400,
            success: false,
          });
        }

        const productJson = await productResponse.json();
        if (!productJson.success || !productJson.data) {
          return res.status(400).send({
            message: `Product with ID ${productId} not found in product database`,
            status: 400,
            success: false,
          });
        }

        const product = productJson.data;
        items.push({
          productId: String(product._id || productId),
          quantity: 1,
          price: product.price,
        });
        totalAmount += product.price;
      } catch (err) {
        return res.status(500).send({
          message: `Failed to connect to product service: ${err.message}`,
          status: 500,
          success: false,
        });
      }
    }

    // Send order creation request to order-service
    let newOrder;
    try {
      const orderResponse = await fetch(`${ORDER_SERVICE_URL}/api/v1/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: String(user._id),
          items,
          totalAmount,
        }),
      });

      if (!orderResponse.ok) {
        return res.status(400).send({
          message: "Failed to create order in order service",
          status: 400,
          success: false,
        });
      }

      const orderJson = await orderResponse.json();
      if (!orderJson.success) {
        return res.status(400).send({
          message: `Order service failed: ${orderJson.message}`,
          status: 400,
          success: false,
        });
      }

      newOrder = orderJson.data;
    } catch (err) {
      return res.status(500).send({
        message: `Failed to connect to order service: ${err.message}`,
        status: 500,
        success: false,
      });
    }

    // Clear the wishlist on successful order confirmation
    user.wishlist = [];
    await user.save();

    res.send({
      message: "Order confirmed successfully",
      status: 200,
      success: true,
      data: {
        order: newOrder,
        user,
      },
    });
  } catch (error) {
    res.status(500).send({
      message: "Something went wrong",
      status: 500,
      success: false,
      error: error.message
    });
  }
};
