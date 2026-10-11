const mongoose = require("mongoose");
const { Schema } = mongoose;

/**
 * Location Sub-Schema
 */
const locationSchema = new Schema(
  {
    area: {
      type: String,
      trim: true,
      default: null
    },
    mapQuery: {
      type: String,
      trim: true,
      default: null
    },
    geo: {
      type: Schema.Types.Mixed,
      default: null
    },
    outsidePuneDistrict: {
      type: Boolean,
      default: false
    }
  },
  { _id: false }
);

/**
 * Effort Sub-Schema
 */
const effortSchema = new Schema(
  {
    level: {
      type: String,
      trim: true,
      enum: {
        values: ["easy", "easy-moderate", "moderate", "moderate-challenging", "challenging"],
        message: "{VALUE} is not a valid effort level"
      },
      default: null
    },
    details: {
      type: String,
      trim: true,
      default: null
    }
  },
  { _id: false }
);

/**
 * Verification Sub-Schema
 */
const verificationSchema = new Schema(
  {
    status: {
      type: String,
      trim: true,
      enum: {
        values: ["needs_review", "added_needs_review", "verified"],
        message: "{VALUE} is not a valid verification status"
      },
      default: "needs_review"
    },
    notes: {
      type: [String],
      default: []
    }
  },
  { _id: false }
);

/**
 * Place Schema for PuneScape
 * Represents tourist destinations around Pune, referencing Category documents by ObjectId.
 */
const placeSchema = new Schema(
  {
    slug: {
      type: String,
      required: [true, "Place slug is required"],
      unique: true,
      trim: true,
      lowercase: true,
      index: true
    },
    name: {
      type: String,
      required: [true, "Place name is required"],
      trim: true
    },
    categories: {
      type: [String],
      default: []
    },
    tags: {
      type: [String],
      default: []
    },
    description: {
      type: String,
      trim: true,
      default: ""
    },
    highlights: {
      type: [String],
      default: []
    },
    location: {
      type: locationSchema,
      default: () => ({})
    },
    howToReach: {
      type: String,
      trim: true,
      default: null
    },
    effort: {
      type: effortSchema,
      default: () => ({})
    },
    trekSuitability: {
      type: String,
      trim: true,
      enum: {
        values: ["everyone", "not_for_children_and_elders"],
        message: "{VALUE} is not a valid trek suitability option"
      },
      default: null
    },
    duration: {
      type: String,
      trim: true,
      default: null
    },
    safetyNote: {
      type: String,
      trim: true,
      default: null
    },
    timings: {
      type: String,
      trim: true,
      default: null
    },
    entryFee: {
      type: String,
      trim: true,
      default: null
    },
    bestSeason: {
      type: String,
      trim: true,
      default: null
    },
    images: {
      type: [String],
      default: []
    },
    source: {
      type: String,
      trim: true,
      default: null
    },
    isPublished: {
      type: Boolean,
      default: true
    },
    verification: {
      type: verificationSchema,
      default: () => ({})
    }
  },
  {
    timestamps: true,
    collection: "places"
  }
);

// Indexes
placeSchema.index({ categories: 1 });
placeSchema.index({ isPublished: 1 });
placeSchema.index({ "location.outsidePuneDistrict": 1 });
placeSchema.index({ tags: 1 });

const Place = mongoose.model("Place", placeSchema);

module.exports = Place;
