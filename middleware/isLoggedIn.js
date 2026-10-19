module.exports.isLoggedIn = (req, res, next) => {
  const isAuthenticated = typeof req.isAuthenticated === "function" ? req.isAuthenticated() : Boolean(req.user);
  if (!isAuthenticated) {
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "You must be logged in to save a place!");
    return res.redirect("/login");
  }
  next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session && req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};
