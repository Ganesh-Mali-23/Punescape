const mongoose = require("mongoose");
const { Schema } = mongoose;
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
});

const plugin = passportLocalMongoose.default || passportLocalMongoose;
userSchema.plugin(plugin);

module.exports = mongoose.model("User", userSchema);
