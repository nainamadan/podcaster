const mongoose = require("mongoose"); // create schemas

const podcasts = new mongoose.Schema(
  {
    frontImage: {
      type: String,
      required: true,
      unique: true,
    },
    audioFile: {
      type: String,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: true,
    },
    desc: {
      type: String,
      required: true,
    },
    // one podcast belongs to one user
    user: {
      type: mongoose.Types.ObjectId,
      ref: "User", // 👈 should match your User model name
    },
    //ek podcast ek hi cateogory ka hoga isliye array ka use nhi krege
    category: 
      {
        type: mongoose.Types.ObjectId,
        ref: "Category", // 👈 should match THIS model’s name
      },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Podcast", podcasts);
