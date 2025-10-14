const express = require('express');
const cors = require("cors");
const app = express();
const user = require("./routes/user");
const podcastapi = require('./routes/podcast');
const cookieparser = require("cookie-parser");
require("dotenv").config();

// ✅ CORS setup
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
    credentials: true,
  })
);

// ✅ Middleware
app.use(express.json());
app.use(cookieparser());
app.use("/uploads" ,express.static("uploads"))

// ✅ Serve uploaded files (⭐ Add this line here)
app.use("/uploads", express.static("uploads"));

// ✅ Connect to DB
require('./connections/conn');

// ✅ Routes
const categoryRouter = require('./routes/category');
app.use("/api/v1", categoryRouter);
app.use("/api/v1", user);
app.use("/api/v1", podcastapi);

// ✅ Start Server
app.listen(process.env.PORT, () => {
  console.log(`Server started at port ${process.env.PORT}`);
});
