const express = require("express");
const router = express.Router();
const savedController = require("../controllers/save.js");
const { isLoggedIn } = require("../middleware/isLoggedIn.js");

router.post("/:slug/save", isLoggedIn, savedController.savePlace);

router.get("/", isLoggedIn, savedController.showSavedPlaces);

router.delete("/:id", isLoggedIn, savedController.deleteSavedPlace);
router.post("/:id/delete", isLoggedIn, savedController.deleteSavedPlace);

module.exports = router;