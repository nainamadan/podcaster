const mongoose = require("mongoose");

const category = new mongoose.Schema(
  {
    categoryName: {
      type: String,
      required: true,
      unique: true,
    },
    // optional: parent category reference (for nested categories)
    podcasts: [
         {
           type: mongoose.Types.ObjectId,          
           ref: "podcasts",
         },
       ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Category", category);
