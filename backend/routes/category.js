// routes/category.js
const express = require('express');
const router = express.Router();
const Cat = require('../models/category');

router.post("/add-category", async (req, resp) => {
  try {
    let { categoryName } = req.body;
    if (!categoryName) return resp.status(400).json({ message: "Category name required" });

    categoryName = categoryName.trim(); // remove extra spaces/newlines

    const cat = new Cat({ categoryName });
    await cat.save();

    return resp.status(200).json({ message: "Category added" });
  } catch (err) {
    console.error(err);
    return resp.status(500).json({ message: "Failed to add category" });
  }
});


module.exports = router;
