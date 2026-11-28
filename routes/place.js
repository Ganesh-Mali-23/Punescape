const express = require("express");
const router = express.Router();
const Place = require("../models/Place.js");
const PlaceController = require("../controllers/place");
const multer = require("multer");
const { storage } = require("../Cloud_config.js");
const upload = multer({ storage });

const ensureLoggedIn = (req, res, next) => {
  const isAuthenticated =
    typeof req.isAuthenticated === "function" ? req.isAuthenticated() : Boolean(req.user);
  if (!isAuthenticated) {
    const referer = req.get("Referer");
    let redirectUrl = "/places";
    if (referer) {
      try {
        redirectUrl = new URL(referer).pathname || "/places";
      } catch {
        redirectUrl = "/places";
      }
    }
    req.session.redirectUrl = redirectUrl;
    req.flash("error", "You must be logged in to upload an image!");
    return res.redirect("/login");
  }
  next();
};

router.get("/", PlaceController.AllPlaces);

router.get("/:slug", PlaceController.show);

router.get("/category/:slug", PlaceController.category);

router.post("/image", ensureLoggedIn, upload.array("images", 5), async (req, res) => {
  const { placeId } = req.body;

  if (!placeId) {
    req.flash("error", "Place not specified.");
    return res.redirect("/places");
  }

  if (!req.files || req.files.length === 0) {
    const existingPlace = await Place.findById(placeId);
    req.flash("error", "Please select at least one image to upload.");
    return res.redirect(existingPlace ? `/places/${existingPlace.slug}` : "/places");
  }

  const urls = req.files.map((file) => file.path).filter(Boolean);
  if (urls.length === 0) {
    const existingPlace = await Place.findById(placeId);
    req.flash("error", "Image upload failed. Please try again.");
    return res.redirect(existingPlace ? `/places/${existingPlace.slug}` : "/places");
  }
  const place = await Place.findByIdAndUpdate(
    placeId,
    { $push: { images: { $each: urls } } },
    { new: true }
  );

  if (!place) {
    req.flash("error", "Place not found.");
    return res.redirect("/places");
  }

  req.flash("success", "Image uploaded successfully!");
  res.redirect(`/places/${place.slug}`);
});
module.exports = router;
