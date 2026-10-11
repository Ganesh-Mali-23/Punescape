const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const ejsMate = require("ejs-mate");
const Place  = require("./models/Place.js");

const app = express();
const PORT = 8080;
const MONGO_URL = "mongodb://127.0.0.1:27017/punescape";

main()
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

app.engine("ejs", ejsMate); 

// Set up view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static files from public/
app.use(express.static(path.join(__dirname, "public")));

// Body parser for form submissions
app.use(express.urlencoded({ extended: true }));

// Home route
app.get("/", async (req,res) => {
    console.log("route reached");
    const allPlaces = await Place.find({});
    res.render("places/home.ejs" , {allPlaces});
});


app.listen(PORT, () => {
  console.log(`Punescape server is running on http://localhost:${PORT}`);
});
