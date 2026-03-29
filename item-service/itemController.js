import { itemData } from "./data.js";


export const getAllItems = async () => {
  return itemData;
};


export const getItemById = async (id) => {
  const item = itemData.find((item) => item.id === parseInt(id));
  if (!item) {
    throw new Error(`Item with ID ${id} not found`);
  }
  return item;
};


export const getItemsByCategory = async (category) => {
  const items = itemData.filter(
    (item) => item.category.toLowerCase() === category.toLowerCase()
  );
  if (items.length === 0) {
    throw new Error(`No items found in category: ${category}`);
  }
  return items;
};


export const searchItems = async (query) => {
  const results = itemData.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );
  if (results.length === 0) {
    throw new Error(`No items matching query: ${query}`);
  }
  return results;
};


export const getItemsByRating = async (minRating) => {
  const items = itemData.filter((item) => item.rating >= parseFloat(minRating));
  if (items.length === 0) {
    throw new Error(`No items found with rating >= ${minRating}`);
  }
  return items;
};


export const getItemsInStock = async () => {
  const items = itemData.filter((item) => item.stock > 0);
  if (items.length === 0) {
    throw new Error("No items in stock");
  }
  return items;
};


export const getItemsByPriceRange = async (minPrice, maxPrice) => {
  const items = itemData.filter(
    (item) => item.price >= parseFloat(minPrice) && item.price <= parseFloat(maxPrice)
  );
  if (items.length === 0) {
    throw new Error(`No items found in price range: $${minPrice} - $${maxPrice}`);
  }
  return items;
};
