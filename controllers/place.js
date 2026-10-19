const Place = require("../models/Place");
const Category = require("../models/Category");
const wrapAsync = require("../utils/wrapAsync");

const renderFilteredPlaces =  wrapAsync(async (req, res, selectedCategory) => {
    
    const categories = await Category.find({ isActive: true }).sort({ order: 1 });

    const filter = {};
    if (selectedCategory && selectedCategory !== "all") {
      const catDoc = await Category.findOne({ slug: selectedCategory });
      if (catDoc) {
        
        filter.categories = { $in: [catDoc.slug, catDoc._id] };
      } else {
        filter.categories = selectedCategory;
      }
    }
    
    const allPlaces = await Place.find(filter);
    
    res.render("places/home.ejs", {
      allPlaces,
      categories,
      selectedCategory: selectedCategory || "all"
    });
});

module.exports.AllPlaces= async (req, res) => {
  const selectedCategory = req.query.category || "all";
  await renderFilteredPlaces(req, res, selectedCategory);
};

module.exports.category= async (req, res) => {
  const selectedCategory = req.params.slug || "all";
  await renderFilteredPlaces(req, res, selectedCategory);
};

module.exports.show = wrapAsync(async (req, res) => {
  const { slug } = req.params;
  const place = await Place.findOne({ slug });
  res.render("places/show.ejs", { place });
});

