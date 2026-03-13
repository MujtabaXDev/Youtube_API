const User = require("../Models/User.model");
const cloudinary = require("cloudinary").v2;
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const SignUp = async (req, res) => {
  const { channelName, email, password } = req.body;
  try {
    // upload image to cloudinary
    const result = await cloudinary.uploader.upload(req.file.path);
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      channelName,
      email,
      password: hashedPassword,
      logoUrl: result.secure_url,
      logoId: result.public_id,
    });
    await user.save();
    const token = jwt.sign(user.toObject(), process.env.JWT_SECRET, {
      expiresIn: "2d",
    });
    res.send(token);
  } catch (error) {
    res.send(error.message);
  }
};

const Update = async (req, res) => {
  try {
    const { channelName, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    updated_data = { channelName, password: hashedPassword };

    // upload image to cloudinary
    if (req.file.path) {
      const result = await cloudinary.uploader.upload(req.file.path);
      updated_data.logoUrl = result.secure_url;
      updated_data.logoId = result.public_id;
    }

    const Updated_user = await User.findByIdAndUpdate(
      req.user._id,
      updated_data,
      { new: true },
    );
    res.json(Updated_user);
  } catch (error) {
    res.send(error.message);
  }
};

const Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const finduser = await User.findOne({ email: email });
    const isMatch = await bcrypt.compare(password, finduser.password);
    if (!isMatch) {
      return res.status(500).json({
        error: "Invalid password",
      });
    }
    const token = jwt.sign(finduser.toObject(), process.env.JWT_SECRET, {
      expiresIn: "2d",
    });
    res.send(token);
  } catch (error) {
    res.send(error.message);
  }
};
const Subcribing = async (req, res) => {
  console.log("working");
  const { ChannelID } = req.body;
  console.log(ChannelID);
  if (ChannelID == req.user._id) {
    res.send("cant subcribe to yourself");
  }
  const subscribers = await User.findByIdAndUpdate(
    req.user._id,
    { $addToSet: { subscribedChannels: ChannelID } },
    { new: true },
  );
  if (!subscribers) {
    return res.status(404).json({ message: "User not found" });
  }
  const subcribed = await User.findByIdAndUpdate(
    ChannelID,
    { $inc: { subscribers: 1 } },
    { new: true },
  );
  res.send({ ...subcribed }, { ...subscribers });
};

const unsubcribe = async (req, res) => {
  console.log("working");
  const { ChannelID } = req.body;
  console.log(ChannelID);
  if (ChannelID == req.user._id) {
    res.send("cant subcribe to yourself");
  }
  const subscribers = await User.findByIdAndUpdate(
    req.user._id,
    { $pull: { subscribedChannels: ChannelID } },
    { new: true },
  );
  if (!subscribers) {
    return res.status(404).json({ message: "User not found" });
  }
  const subcribed = await User.findByIdAndUpdate(
    ChannelID,
    { $inc: { subscribers: -1 } },
    { new: true },
  );
  res.send({ ...subcribed }, { ...subscribers });
};
module.exports = { SignUp, Login, Subcribing, unsubcribe,Update};
