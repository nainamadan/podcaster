// routes/category.js
const express = require('express');
const router = express.Router();
const Cat = require('../models/category');

router.post("/add-category", async (req, resp) => {
  const { categoryName } = req.body;
  const cat = new Cat({ categoryName });
  await cat.save();
  return resp.status(200).json({ message: "category added" });
});

module.exports = router;
