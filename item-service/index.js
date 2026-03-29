import express from "express";
import cors from "cors";
import itemRouter from "./itemRoutes.js";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "*",
  }),
);

app.listen(5000, () => {
  console.log("Server is running on port 5000...");
});

app.get("/", async (req, res) => {
  res.status(200).json({
    message: "Item service is running...",
  });
});

app.get("/health", async (req, res) => {
  res.status(200).json({
    message: "Item Service is live...",
  });
});

app.use("/items", itemRouter);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});
