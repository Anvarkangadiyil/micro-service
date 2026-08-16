export const SERVICE_URLS = {
  PRODUCT: process.env.PRODUCT_SERVICE_URL || "http://localhost:3002",
  USER: process.env.USER_SERVICE_URL || "http://localhost:3003",
  ORDER: process.env.ORDER_SERVICE_URL || "http://localhost:3001",
  GATEWAY: process.env.API_GATEWAY_URL || "http://localhost:3004",
};

export const CURRENCY = {
  code: "USD",
  symbol: "$",
};

export const SITE_CONFIG = {
  name: "LUXE",
  description: "A premium modern marketplace for curated products.",
};
