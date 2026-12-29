const mongoose = require("mongoose");

const REPORT_TYPES = ["Lost", "Found"];
const ITEM_CATEGORIES = [
  "Electronics",
  "ID Card",
  "Books",
  "Bags",
  "Accessories",
  "Other",
];
const ITEM_STATUSES = ["Open", "Claimed", "Returned"];

const itemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, "Item name is required"],
      trim: true,
      maxlength: [120, "Item name cannot exceed 120 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    reportType: {
      type: String,
      enum: {
        values: REPORT_TYPES,
        message: "Report type must be either Lost or Found",
      },
      required: [true, "Report type is required"],
    },
    category: {
      type: String,
      enum: {
        values: ITEM_CATEGORIES,
        message:
          "Category must be one of Electronics, ID Card, Books, Bags, Accessories, Other",
      },
      required: [true, "Category is required"],
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      maxlength: [150, "Location cannot exceed 150 characters"],
    },
    reportDate: {
      type: Date,
      required: [true, "Report date is required"],
    },
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
      maxlength: [100, "Student name cannot exceed 100 characters"],
    },
    rollNumber: {
      type: String,
      required: [true, "Roll number is required"],
      trim: true,
      maxlength: [40, "Roll number cannot exceed 40 characters"],
    },
    contactEmail: {
      type: String,
      required: [true, "Contact email is required"],
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please provide a valid contact email address",
      ],
    },
    status: {
      type: String,
      enum: {
        values: ITEM_STATUSES,
        message: "Status must be Open, Claimed, or Returned",
      },
      default: "Open",
    },
  },
  {
    timestamps: true,
    collection: "items",
  }
);

const Item = mongoose.model("Item", itemSchema);

module.exports = Item;
module.exports.REPORT_TYPES = REPORT_TYPES;
module.exports.ITEM_CATEGORIES = ITEM_CATEGORIES;
module.exports.ITEM_STATUSES = ITEM_STATUSES;
