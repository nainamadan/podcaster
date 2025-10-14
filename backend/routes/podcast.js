const router = require('express').Router();
const authMiddleware = require("../middleware/authMiddleware"); // checks if user is logged in
const upload = require("../middleware/multer"); // middleware for handling file uploads
const Category = require("../models/category");
const Podcasts = require("../models/podcasts");
const User = require("../models/user");

// ===========================
// ADD PODCAST
// ===========================
router.post("/add-podcast", authMiddleware, upload, async (req, resp) => {
  try {
    const { title, desc, category } = req.body;

    // Check files
    if (!req.files?.frontImage || !req.files?.audioFile) {
      return resp.status(400).json({ message: "Please upload both files" });
    }

    const frontImage = req.files.frontImage[0].path;
    const audioFile = req.files.audioFile[0].path;

    if (!title || !desc || !category) {
      return resp.status(400).json({ message: "All text fields are required" });
    }

    const { user } = req;
    const cat = await Category.findOne({ categoryName: category });
    if (!cat) {
      return resp.status(400).json({ message: "Category not found" });
    }

    const newPodcast = new Podcasts({
      title,
      desc,
      category: cat._id,
      frontImage,
      audioFile,
      user: user._id,
    });

    await newPodcast.save();

    // Add podcast reference to category
    await Category.findByIdAndUpdate(cat._id, {
      $push: { podcasts: newPodcast._id },
    });

    resp.status(201).json({
      message: "Podcast added successfully",
      podcast: newPodcast,
    });
  } catch (err) {
    console.error(err);
    resp.status(500).json({ message: "Error uploading podcast" });
  }
});

// ===========================
// GET ALL PODCASTS
// ===========================
router.get("/get-podcasts", async (req, resp) => {
    console.log("GET /get-podcasts hit ✅");
  try {
    const podcasts = await Podcasts.find()
      .populate("category")
      .sort({ createdAt: -1 });
console.log("Fetched podcasts:", podcasts.length);
    return resp.status(200).json({ data: podcasts });
  } catch (error) {
      console.error("🔥 Error in /get-podcasts route:");
    console.error(error);
    resp.status(500).json({ error: error });
  }
});

// ===========================
// GET PODCASTS OF LOGGED-IN USER
// ===========================
router.get("/getuser-podcasts", authMiddleware, async (req, res) => {
  try {
    const { user } = req;
    if (!user) {
      return res.status(401).json({ message: "Unauthorized: No user found" });
    }

    const userid = user._id;
    const data = await User.findById(userid)
      .populate({
        path: "podcasts",
        populate: { path: "category" },
      })
      .select("-password");

    if (!data) {
      return res.status(404).json({ message: "User not found" });
    }

    // Ensure podcasts array exists
    const podcasts = data.podcasts || [];

    // Sort newest first
    podcasts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return res.status(200).json({ data: podcasts });
  } catch (error) {
    console.error("Error in /getuser-podcasts:", error);
    res.status(500).json({ error: error.message });
  }
});

// ===========================
// GET PODCAST BY ID
// ===========================
router.get("/get-podcast/:id", authMiddleware, async (req, resp) => {
  try {
    const { id } = req.params;
    const podcast = await Podcasts.findById(id).populate("category");
    if (!podcast) {
      return resp.status(404).json({ message: "Podcast not found" });
    }
    return resp.status(200).json({ data: podcast });
  } catch (err) {
    console.error(err);
    resp.status(500).json({ message: "Internal server error" });
  }
});

// ===========================
// GET PODCASTS BY CATEGORY
// ===========================
router.get("/category/:cat", authMiddleware, async (req, resp) => {
  try {
    const { cat } = req.params;
    const categories = await Category.find({ categoryName: cat }).populate({
      path: "podcasts",
      populate: { path: "category" },
    });

    let podcasts = [];
    categories.forEach((category) => {
      podcasts = [...podcasts, ...category.podcasts];
    });

    return resp.status(200).json({ data: podcasts });
  } catch (err) {
    console.error(err);
    resp.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
