
const express=require('express');
// const cors = require("cors");
const app=express();
const user=require("./routes/user")
 const podacastapi = require('./routes/podcast');

const cookieparser=require("cookie-parser")
require("dotenv").config();
// app.use(cors());
// jo bhi data frontend se backend me bhej rhe h vo json me hoga or ulta v json format me hota h transfer
app.use(express.json());
app.use(cookieparser())
// // config is a fns

require('./connections/conn');
const categoryRouter = require('./routes/category');
app.use("/api/v1", categoryRouter)
 app.use("/api/v1",user);
app.use("/api/v1",podacastapi);
// Book routes
 //const bookRouter = require("./routes/book");
 //app.use("/api/v1", bookRouter);
// const favRouter = require("./routes/fav");
// app.use("/api/v1", favRouter);
// const cartRouter = require("./routes/cart");
// app.use("/api/v1", cartRouter);
// const ordersRouter = require("./routes/orders");
// app.use("/api/v1", ordersRouter);
//creating port
app.listen(process.env.PORT,()=>{
  console.log(`server started at port ${process.env.PORT}`);
})
