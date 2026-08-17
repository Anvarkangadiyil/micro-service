const productServiceApi =
  process.env.PRODUCT_SERVICE_URL || "http://localhost:3002/api/v1/products/";
const orderServiceApi =
  process.env.ORDER_SERVICE_URL || "http://localhost:3001/api/v1/orders/";
const userServiceApi =
  process.env.USER_SERVICE_URL || "http://localhost:3003/api/v1/users/";
export { productServiceApi, orderServiceApi, userServiceApi };
