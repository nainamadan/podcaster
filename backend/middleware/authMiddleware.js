const jwt=require("jsonwebtoken");
const User=require("../models/user")
const authMiddleware=async(req,resp,next)=>{
  // token taken from frontend
  const token=req.cookies.podcasterUserToken;
  try{
if(token){
  // decode teh token(jiske and kuch data hoga)..agr token change hogya toh decode nhi ho payega
  const decode=jwt.verify(token,process.env.JWT_SECRET);
  const user=await User.findById(decode.id)
  if(!user){
    return resp.status(404).json({message:"user not found"});
  }
  // jb ye middleware pura hoje toh next pe chla jaaye
  req.user=user;
  next();
}
  }
  catch(error){
    console.log(error);
    resp.status(500).json({message:"invald token"})
  }
}

module.exports =authMiddleware;