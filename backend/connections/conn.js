const mongoose=require('mongoose')
const conn=async()=>{
  try{
    // connecting with database
await mongoose.connect(`${process.env.URI}`)
console.log("connected to database using compass")
  }
  catch(error){
console.log(error)
  }
}
conn();          //fn call