const Place = require("../models/Place.js");
const Save = require("../models/Save.js");
const wrapAsync = require("../utils/wrapAsync");

module.exports.savePlace = wrapAsync(async (req, res) => {
    const isAuthenticated = typeof req.isAuthenticated === "function" ? req.isAuthenticated() : Boolean(req.user);
    if (!isAuthenticated) {
        req.flash("error", "You must be logged in to save a place!");
        return res.redirect("/login");
    }

    const { slug } = req.params;
    const place = await Place.findOne({ slug });
    if (!place) {
        req.flash("error", "Place not found!");
        return res.redirect("/places");
    }

    const userId = req.user ? (req.user._id || req.user.id || req.user) : null;
    const existingSave = await Save.findOne({
        place: place._id,
        user: userId,
    });

    if (existingSave) {
        req.flash("error", "You have already saved this place!");
        return res.redirect(`/places/${place.slug}`);
    }

    const savedPlace = new Save({
        place: place._id,
        user: userId,
    });
    await savedPlace.save();
    req.flash("success", "Place saved successfully!");
    res.redirect(`/places/${place.slug}`);
});

module.exports.showSavedPlaces = wrapAsync(async (req, res) => {
    const isAuthenticated = typeof req.isAuthenticated === "function" ? req.isAuthenticated() : Boolean(req.user);
    if (!isAuthenticated) {
        req.flash("error", "You must be logged in to save a place!");
        return res.redirect("/login");
    }
    const userId = req.user ? (req.user._id || req.user.id || req.user) : null;
    const places = await Save.find({ user: userId }).populate("place");
    res.render("places/save", { places });
});

module.exports.deleteSavedPlace = wrapAsync(async (req, res) => {
    const isAuthenticated = typeof req.isAuthenticated === "function" ? req.isAuthenticated() : Boolean(req.user);
    if (!isAuthenticated) {
        req.flash("error", "You must be logged in to modify saved places!");
        return res.redirect("/login");
    }
    const { id } = req.params;
    const savedRecord = await Save.findById(id);
    if (!savedRecord) {
        req.flash("error", "Saved place not found!");
        return res.redirect("/saved");
    }
    const currentUserId = req.user ? (req.user._id || req.user.id || req.user) : null;
    if (!currentUserId || savedRecord.user.toString() !== currentUserId.toString()) {
        req.flash("error", "You do not have permission to access or modify another user's saved place!");
        return res.redirect("/saved");
    }
    await Save.findByIdAndDelete(id);
    req.flash("success", "Place removed from saved list!");
    res.redirect("/saved");
});