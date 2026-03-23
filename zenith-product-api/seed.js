require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product"); // adjust path if needed
const connectDB = require("./config/connection");

const seedProducts = [
  {
    name: "Zenith Phone",
    description: "High-end smartphone with excellent camera.",
    price: 699.99,
    category: "Electronics",
    inStock: true,
    tags: ["phone", "electronics", "mobile"],
  },
  {
    name: "Zenith Laptop",
    description: "Powerful laptop for professionals.",
    price: 1299.99,
    category: "Electronics",
    inStock: true,
    tags: ["laptop", "computer", "electronics"],
  },
  {
    name: "Zenith Coffee Mug",
    description: "Ceramic mug for coffee lovers.",
    price: 12.5,
    category: "Home & Kitchen",
    inStock: true,
    tags: ["mug", "kitchen", "coffee"],
  },
];

const seedDB = async () => {
  try {
    await connectDB();
    await Product.deleteMany(); // clears existing products
    const inserted = await Product.insertMany(seedProducts);
    console.log(`Inserted ${inserted.length} products`);
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDB();