import express from "express";
import cors from "cors";
import { createProxyMiddleware } from "http-proxy-middleware";
import { GATEWAY_CONFIG, SERVICES } from "./config.js";

const app = express();

const getServiceNameFromPath = (path = "") => {
  const segments = path.split("/").filter(Boolean);
  return segments[0];
};

app.use(express.json());
app.use(
  cors({
    origin: "*",
  }),
);

app.get("/", (req, res) => {
  const serviceList = Object.entries(SERVICES).reduce((acc, [key, service]) => {
    acc[key] = service.url;
    return acc;
  }, {});

  res.status(200).json({
    message: "API Gateway is running...",
    version: "1.0.0",
    services: serviceList,
  });
});

app.get("/gateway/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Gateway is live",
    timestamp: new Date().toISOString(),
  });
});

app.get("/gateway/services/health", async (req, res) => {
  const healthStatus = {};

  for (const [serviceName, service] of Object.entries(SERVICES)) {
    try {
      const response = await fetch(`${service.url}/health`, {
        signal: AbortSignal.timeout(5000),
      });
      healthStatus[serviceName] = response.ok ? "healthy" : "unhealthy";
    } catch (error) {
      healthStatus[serviceName] = "unhealthy";
    }
  }

  res.status(200).json({
    success: true,
    gateway: "healthy",
    services: healthStatus,
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/v1", (req, res, next) => {
  const service = getServiceNameFromPath(req.path);

  if (!service || !SERVICES[service]) {
    return res.status(404).json({
      success: false,
      message: `Service '${service}' not found`,
      availableServices: Object.keys(SERVICES),
    });
  }

  next();
});

app.use(
  "/api/v1",
  createProxyMiddleware({
    changeOrigin: true,
    xfwd: true,
    router: (req) => {
      const service = getServiceNameFromPath(req.path);
      return SERVICES[service].url;
    },
    pathRewrite: (path) => {
      const segments = path.split("/").filter(Boolean);
      const servicePath = segments.slice(1);
      return `/${servicePath.join("/")}`;
    },
    on: {
      error: (err, req, res) => {
        const service = getServiceNameFromPath(req.path);
        res.status(503).json({
          success: false,
          message: `Service '${service}' is unavailable`,
          error:
            GATEWAY_CONFIG.NODE_ENV === "development"
              ? err.message
              : "Proxy connection failed",
        });
      },
    },
  }),
);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found",
    path: req.path,
    hint: "Use /api/v1/:service/:endpoint format",
  });
});

app.use((err, req, res, next) => {
  console.error("Gateway Error:", err);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error: GATEWAY_CONFIG.NODE_ENV === "development" ? err.message : undefined,
  });
});

app.listen(GATEWAY_CONFIG.PORT, () => {
  console.log(`API Gateway is running on port ${GATEWAY_CONFIG.PORT}...`);
  console.log(`Environment: ${GATEWAY_CONFIG.NODE_ENV}`);
  console.log("Registered Services:");
  Object.entries(SERVICES).forEach(([name, service]) => {
    console.log(`   - ${name}: ${service.url}`);
  });
  console.log("Gateway ready to forward requests to /api/v1/:service/*");
});
