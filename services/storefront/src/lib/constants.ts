export const SERVICE_URLS = {
  GATEWAY: process.env.API_GATEWAY_URL || "http://localhost:3004",
  PRODUCT: process.env.API_GATEWAY_URL || process.env.PRODUCT_SERVICE_URL || "http://localhost:3004",
  USER: process.env.API_GATEWAY_URL || process.env.USER_SERVICE_URL || "http://localhost:3004",
  ORDER: process.env.API_GATEWAY_URL || process.env.ORDER_SERVICE_URL || "http://localhost:3004",
};

export const CURRENCY = {
  code: "USD",
  symbol: "$",
};

export const SITE_CONFIG = {
  name: "LUXE",
  description: "A premium modern marketplace for curated products.",
};
