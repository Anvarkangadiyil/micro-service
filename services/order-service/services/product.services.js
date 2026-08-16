import { PRODUCT_SERVICE_URL } from "../config/env.js";

export class ProductServices {
  static instance;

  static getInstance() {
    if (!ProductServices.instance) {
      ProductServices.instance = new ProductServices();
    }
    return ProductServices.instance;
  }

  constructor() {
    this.apiUrl = `${PRODUCT_SERVICE_URL || "http://localhost:3002"}/api/v1/products`;
  }

  async findProductById(productId) {
    try {
      const response = await fetch(`${this.apiUrl}/${productId}`);
      if (!response.ok) {
        return null;
      }
      const data = await response.json();
      return data.success ? data.data : (data._id ? data : null);
    } catch (error) {
      console.error("Error connecting to Product Service:", error.message);
      return null;
    }
  }

  async getAllProducts() {
    try {
      const response = await fetch(this.apiUrl);
      if (!response.ok) {
        return [];
      }
      const data = await response.json();
      return data.success && Array.isArray(data.data) ? data.data : (Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error connecting to Product Service:", error.message);
      return [];
    }
  }
}

// Pre-initialize instance so ProductServices.instance is available
ProductServices.instance = ProductServices.getInstance();
