import express from "express";
import {
  getAllItems,
  getItemById,
  getItemsByCategory,
  searchItems,
  getItemsByRating,
  getItemsInStock,
  getItemsByPriceRange,
} from "./itemController.js";

const router = express.Router();


router.get("/", async (req, res) => {
  try {
    const items = await getAllItems();
    res.status(200).json({
      success: true,
      data: items,
      count: items.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


router.get("/:id", async (req, res) => {
  try {
    const item = await getItemById(req.params.id);
    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
});


router.get("/category/:category", async (req, res) => {
  try {
    const items = await getItemsByCategory(req.params.category);
    res.status(200).json({
      success: true,
      data: items,
      count: items.length,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
});


router.get("/search/:query", async (req, res) => {
  try {
    const items = await searchItems(req.params.query);
    res.status(200).json({
      success: true,
      data: items,
      count: items.length,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
});


router.get("/rating/:minRating", async (req, res) => {
  try {
    const items = await getItemsByRating(req.params.minRating);
    res.status(200).json({
      success: true,
      data: items,
      count: items.length,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
});


router.get("/stock/available", async (req, res) => {
  try {
    const items = await getItemsInStock();
    res.status(200).json({
      success: true,
      data: items,
      count: items.length,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
});

router.get("/price/:minPrice/:maxPrice", async (req, res) => {
  try {
    const items = await getItemsByPriceRange(
      req.params.minPrice,
      req.params.maxPrice
    );
    res.status(200).json({
      success: true,
      data: items,
      count: items.length,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
});

export default router;
