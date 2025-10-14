const router = require('express').Router();
const User = require("../models/user");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authMiddleware=require("../middleware/authMiddleware")

// const {authenticatetoken}=require("./userAuth");

// sign up route databse  me bhej rheh isliye post request
router.post("/sign-up",async(req,resp)=>{
try{
  // user request se kya kya lena h body me kya kya bhejga vo
const {username,email,password}=req.body;
// check krege wheter this is avable or not
if(username.length<4){
  return resp.status(400).json({message:"userame length should be greater than 3"})
}
// exist  toh nhi krta  na databse me phle se toh use ko require krlo models me se
const existinguser=await User.findOne({username:username});
if(existinguser){
  return resp.status(400).json({message:"userame already exist"});
}
// check email exist
// email=>databse me jo emailh h vo :email (jo hm bhej rhe h)
const existingemail=await User.findOne({email:email});
if(existingemail){
  return resp.status(400).json({message:"email already exist"});
}
// password length
if(password.length<=5){
  return resp.status(400).json({message:"password length should be greater than 5"})
}
// // user create krne se phle password ki hasng
// const hashpass=await bcrypt.hash(password,10)
// Step 1: Generate salt
const salt = await bcrypt.genSalt(10);  // 10 rounds
// Step 2: Hash password with salt
const hashedpass = await bcrypt.hash(password, salt);
// agr ye sb pass hoje toh usercreate hojega
const newuser=new User({
  username:username,
  email:email,
  password:hashedpass,
})
  // save krdiya user ko databse me 
await newuser.save();
return resp.status(200).json({message:"signup successfully"})
}
catch(error){
  // agr error ayega toh status 500(backend errr) chla jayega or hmme ye msg mil jega
resp.status(500).json({message:"internal server error"})
}
})


// router.post("/sign-in", async (req, resp) => {
//   try {
//     const { email, password } = req.body;

//     const existingUser = await User.findOne({ email });
//     if (!existingUser) {
//       return resp.status(400).json({ message: "Invalid credentials" });
//     }

//     const isMatch = await bcrypt.compare(password, existingUser.password);
//     if (!isMatch) {
//       return resp.status(400).json({ message: "Invalid credentials" });
//     }
// // generate jwt token agr merep right token h toh mai user ka email or id dekh ski hu
//     const token = jwt.sign(
//       // id or email btayega kiska token h fir ek secret bhej diya taaki vo decrypt hoje or fir vo token expire hoga 30 din me 
//       { id: existingUser._id,
//          email: existingUser.email },
//       process.env.JWT_SECRET,
//       { expiresIn: "30d" }
//     );
//     // resp.cookie ki help se data bhej do
//    resp.cookie("podcasterUserToken", token, {
//   httpOnly: true,
//   maxAge: 30*24*60*60*1000, // 30 days
//   secure: false, // disable HTTPS requirement
//   sameSite: 'lax' // safe for localhost
// });


//     return resp.status(200).json({
//       id: existingUser._id,
//       username: existingUser.username,
//       email: existingUser.email,
//       // token: token,
//       message: "sign in successfully"
//     });

//   } catch (error) {
//     console.error("Signin error:", error);
//     resp.status(500).json({ message: "Internal server error" });
//   }
// });

router.post("/sign-in", async (req, resp) => {
  try {
    const { email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (!existingUser) return resp.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) return resp.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: existingUser._id, email: existingUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    resp.cookie("podcasterUserToken", token, {
      httpOnly: true,
      maxAge: 30*24*60*60*1000,
      secure: false,
      sameSite: 'lax'
    });

    return resp.status(200).json({
      id: existingUser._id,
      username: existingUser.username,
      email: existingUser.email,
      message: "Sign in successfully"
    });
  } catch (error) {
    console.error(error);
    resp.status(500).json({ message: "Internal server error" });
  }
});

router.post("/logout",async(req,resp)=>{
resp.clearCookie("podcastUserToken",{
  httpOnly:true,
})
resp.status(200).json({message:"logged out"})



})

// cokies present or not
router.get("/check-cookie",async(req,resp)=>{
  const token=req.cookies.podcasterUserToken;
  if(token){
     return resp.status(200).json({message:true});
  }
    return resp.status(200).json({message:false});
})

// routes to fetch user detail
// jb koi user info maangega toh request jayegi middleware pe agr vo true hogya toh vo ek value pass krega toh ajise maine email uthaa li req.user me se
router.get("/user-details",authMiddleware,async(req,resp)=>{
  try{
    // fetching email from user not from body becoz jb v user fetch krege toh check krege user authenticated h ya nhi mtlb user ki info uske alaw or kissi ko ni de skte hence middleware s created
const {email}=req.user;
const existingUser=await User.findOne({email:email}).select("-password")
return resp.status(200).json({user:existingUser,})
  }
 catch (error) {
    console.error(error);
    resp.status(500).json({error:error });
  }
})

module.exports=router;