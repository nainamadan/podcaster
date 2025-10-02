// multer kya krega=>jo bhi file aayegi vo usko upload krne me help krega

const multer=require("multer")

// set storage
const storage=multer.diskStorage({      //harddrive me hi saara data store hoga
  destination:(req,file,cb)=>{
// cb callback hoga toh dekh lege
cb(null,"uploads/") ; //backend me hi uploads anaam ka folder hoga jo ki destnation hpgo
  },
  filename:(req,file,cb)=>{
    // jo file frontend se laayege usko uploads me rkh dege or iage ka jo title h usko uniquely  identfy krne k liye date.now ka use hota h or uska original name sath me aajgea
    cb(null,`${Date.now()},${file.originalname}`);
  }
})

// initlise upload
const upload=multer({
  storage:storage,
}).fields([  //ek array hoga
  // image thumbnail or audio file
  {name:"frontImage",maxCount:1}, //max count 1 hoga agr koi chiz1 se jyada baar ayegi toh vo accept ni hoga
  {name:"audioFile",maxCount:1},
]);



module.exports=upload