const express = require("express");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const dotenv = require("dotenv");

dotenv.config();

const app = express();


// Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET,
});


// Multer setup (store file temporarily)
const upload = multer({ dest: "uploads/" });
const middleware = (req,res,next)=>{
    upload.single("picture");
    next()};
app.get("/",(req,res)=>{
    res.json({mesage:"this is working"})
})
app.post("/upload",middleware, async (req, res) => {

  try {

    // Upload file to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "pictures"
    });a// server.js
const express = require("express");
const mongoose = require("mongoose");
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/testdb")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// --------------------
// User Model
// --------------------
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  subscribers: { type: Number, default: 0 }
});

const User = mongoose.model("User", userSchema);

// --------------------
// Routes
// --------------------

// 1️⃣ Add new user
app.post("/add-user", async (req, res) => {
  try {
    const { name } = req.body;
    const newUser = new User({ name });
    await newUser.save();
    res.json({ message: "User created", user: newUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2️⃣ Increment subscribers
app.post("/subscribe/:userId", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.userId,
      { $inc: { subscribers: 1 } },
      { new: true }
    );
    if (!updatedUser) return res.status(404).json({ message: "User not found" });
    res.json({ message: "Subscribed!", subscribers: updatedUser.subscribers });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3️⃣ Update user info (partial update)
app.patch("/update-user/:userId", async (req, res) => {
  try {
    const updatedData = {};

    // Only include fields that exist in the model
    if (req.body.name) updatedData.name = req.body.name;
    if (req.body.subscribers !== undefined) updatedData.subscribers = req.body.subscribers;

    const updatedUser = await User.findByIdAndUpdate(
      req.params.userId,
      { $set: updatedData },
      { new: true }
    );

    if (!updatedUser) return res.status(404).json({ message: "User not found" });

    res.json({ message: "User updated", user: updatedUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --------------------
// Start Server
// --------------------
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

    res.json({
      message: "Upload successful",
      cloudinary_url: result.secure_url
    });

  } catch (error) {

    res.status(500).json({
      message: "Upload failed",
      error: error.message
    });

  }

});


// Start server
app.listen(3001, () => {
  console.log("Server running on port 3001");
});