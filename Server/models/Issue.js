const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    category: String,
    address: String,
    location: {
      lat: Number,
      lng: Number,
    },
    image: String,
    status: {
      type: String,
      default: "Reported",
      enum: ["Reported", "In Progress", "Resolved"],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Issue", issueSchema);
 