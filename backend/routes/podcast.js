const router = require('express').Router();
const { CgSmartHomeRefrigerator } = require('react-icons/cg');
const authMiddleware=require("../middleware/authMiddleware")    //checks if the user is logged in
const upload=require("../middleware/multer") //middleware for handling file uploads (images and audio).
const Category=require("../models/category");
const podcasts = require('../models/podcasts');
const Podcasts=require("../models/podcasts")
const User= require("../models/user")
// add podcast
// yha pe v middleware use krege becoz jo podcast add krpayega vo sirf user hoga r koi nh
// jaise hi middleware hojayega toh upload bhi  hojega

router.post("/add-podcast", authMiddleware, upload, async (req, resp) => {
  try {
    const { title, desc, category } = req.body;
    if (!req.files || !req.files["frontImage"] || !req.files["audioFile"]) {
      return resp.status(400).json({ message: "All files are required" });
    }
    const frontImage = req.files["frontImage"][0].path;
    const audioFile = req.files["audioFile"][0].path;

    if (!title || !desc || !category || !frontImage || !audioFile) {
      return resp.status(400).json({ message: "All fields are required" });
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
      user: user._id
    });

    await newPodcast.save();

    await Category.findByIdAndUpdate(cat._id, { $push: { podcasts: newPodcast._id } });

    return resp.status(201).json({ message: "Podcast added successfully", podcast: newPodcast });
  } catch (err) {
    console.error(err);
    return resp.status(500).json({ message: "podcast not added" });
  }
  
});

// get podcast
router.get("/get-podcasts",async(req,resp)=>{
  try{
    // jitne bhi podcast hoge vo saare aajege usko sort krdege desc order me mtlb recently added wali phle aajegi
const podcast=await Podcast.find().populate("category").sort({createdAt: -1});
return resp.status(200).json({data:podcast})
  }
   catch (error) {
    console.error(error);
    resp.status(500).json({error:error });
  }
})

// ek particualr user ki podcast jisme authmiddleware ka sue krege kyuki sirf ussi user ko dikhege
router.get("/getuser-podcasts",async(req,resp)=>{
  try{
    const {user}=req;
    const userid=user._id;
    // populate all podacst with objec id
    const data= await User.findById(userid).populate({path:"podcasts",populate:{path:"category"},
    }).select("-password");
    // data in desc order
    if(data&&data.podcasts){
      data.podcasts.sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt))
    }
return resp.status(200).json({data:data.podcasts})
  }
   catch (error) {
    console.error(error);
    resp.status(500).json({error:error });
  }
})

// get podcast by id
router.get("/get-podcast/:id",authMiddleware,async(req,resp)=>{
try{
  // params mtlb url me se lelo uski id
const {id}=req.params;
const podcasts=await Podcasts.findById(id).populate("category");
return resp.status(200).json({data:data.podcasts})
}
catch(err){
   resp.status(500).json({message:"internal server error"})
}
})


// getpodcast by cteogory
router.get("/category/:cat",authMiddleware,async(req,resp)=>{
try{
  // params mtlb url me se lelo uski id
const {cat}=req.params;
const categories=await Category.find({categoryName:cat}).populate({path:"podcasts",populate:{path:"category"},
    });
    let podacast=[];
    categories.forEach((category)=>{
      podcasts=[...podcasts,...category.podcasts]
    })
return resp.status(200).json({data:data.podcasts})
}
catch(err){
   resp.status(500).json({message:"internal server error"})
}
})
module.exports=router;




