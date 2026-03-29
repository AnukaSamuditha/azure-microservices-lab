export const GATEWAY_CONFIG = {
  PORT: process.env.GATEWAY_PORT || 4000,
  NODE_ENV: process.env.NODE_ENV || "development",
};


export const SERVICES = {
  items: {
    url: process.env.ITEM_SERVICE_URL || "http://localhost:5000",
  },
  // users: {
  //   url: "http://localhost:5001",
  //   prefix: "/users",
  // },
  // orders: {
  //   url: "http://localhost:5002",
  //   prefix: "/orders",
  // },
};
