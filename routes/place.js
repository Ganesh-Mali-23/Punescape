const express = require("express");
const router = express.Router();
const PlaceController=require("../controllers/place");

router.get("/", PlaceController.AllPlaces);

router.get("/:slug", PlaceController.show);

router.get("/category/:slug", PlaceController.category);

module.exports = router;
