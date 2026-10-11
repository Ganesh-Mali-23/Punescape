const mongoose = require("mongoose");
const { Schema } = mongoose;

/**
 * Category Schema for PuneScape
 * Represents tourism categories (e.g. Trekking, Temples, Nature & Scenic).
 */
const categorySchema = new Schema(
  {
    slug: {
      type: String,
      required: [true, "Category slug is required"],
      unique: true,
      trim: true,
      lowercase: true,
      index: true
    },
    name: {
      type: String,
      required: [true, "Category name is required"],
      trim: true
    },
    icon: {
      type: String,
      trim: true,
      default: null
    },
    description: {
      type: String,
      trim: true,
      default: ""
    },
    order: {
      type: Number,
      default: 0
    },
    showTrekSuitability: {
      type: Boolean,
      default: false
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true,
    collection: "categories"
  }
);

// Indexes
categorySchema.index({ isActive: 1, order: 1 });

const Category = mongoose.model("Category", categorySchema);

module.exports = Category;
