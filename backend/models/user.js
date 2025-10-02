// user ke pass ye saari chize user ki hogi
const mongoose = require("mongoose"); // create schemas

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    // ek user multiple podcast bna skta h isliye ek array bna dege
    podcasts: [
      {
        type: mongoose.Types.ObjectId,          //jo mongodb h usme hr data ko objectd milti h toh us id ko hm podcast me store krte jayege
        ref: "podcasts", // make sure this matches your podcast model name
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
