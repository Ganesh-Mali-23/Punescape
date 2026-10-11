const mongoose = require("mongoose");
const Category = require("../models/Category");
const Place = require("../models/Place");

const categoriesData = require("./categories.json");
const placesData = require("./places.json");

const MONGO_URL = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/punescape";

async function main() {
  await mongoose.connect(MONGO_URL);
  console.log("Connected to MongoDB for database initialization.");
  await initDB();
  await mongoose.disconnect();
  console.log("Disconnected from MongoDB.");
}

async function initDB() {
  console.log("Starting database initialization...");
  await Category.deleteMany({}); 
  await Category.insertMany(categoriesData);
  console.log("category data was initialized");
  await Place.deleteMany({}); 
  await Place.insertMany(placesData);
  console.log("places data was initialized");
}

main();
