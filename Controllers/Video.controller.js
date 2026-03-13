const User = require("../Models/User.model");
const mongoose = require("mongoose");
const Vedio = require("../Models/video.model");
const cloudinary = require("cloudinary").v2;
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const upload = async (req, res) => {
  const { title, description, category, tags } = req.body;
  try {
    console.log(req.files.thumb[0]);
    // upload image to cloudinary
    if (!req.files || !req.files.thumb[0].path || !req.files.video[0].path) {
      console.log("k");
      return res.status(400).json({ error: "Thumbnail/video is required" });
    }
    const thumbnailFile = await cloudinary.uploader.upload(
      req.files.thumb[0].path,
      {
        resource_type: "image", // important for images
      },
    );
    const videoFile = await cloudinary.uploader.upload(
      req.files.video[0].path,
      {
        resource_type: "video",
      },
    );

    const info = new Vedio({
      _id: new mongoose.Types.ObjectId(),
      title: title,
      description: description,
      user_id: req.user._id, // or send from body if you want
      videoUrl: videoFile.secure_url,
      thumbnailUrl: thumbnailFile.secure_url,
      thumbnailId: thumbnailFile.public_id,
      category: category,
      tags: tags ? tags.split(",") : [],
    });
    await info.save();
    res.send(info);
  } catch (error) {
    res.send(error.message);
  }
};

const update = async (req, res) => {
  const { title, description, category, tags } = req.body;
  const videoId = req.params.id;
  old_data = await Vedio.findOne({ _id: videoId });
  try {
    console.log(req.files.thumb[0]);
    // upload image to cloudinary
    if (!req.files || !req.files.thumb[0].path) {
      console.log("k");
      return res.status(400).json({ error: "Thumbnail/video is required" });
    }
    const thumbnailFile = await cloudinary.uploader.upload(
      req.files.thumb[0].path,
      {
        resource_type: "image", // important for images
      },
    );
    old_data.title = title;
    old_data.description = description;
    old_data.category = category;
    old_data.thumbnailUrl = thumbnailFile.secure_url;
    old_data.tags = tags ? tags.split(",") : [];
    old_data.thumbnailUrl = thumbnailFile.public_id;

    const updatedVideo = await Vedio.findByIdAndUpdate(
      videoId,
      old_data,
      { new: true }, // return the updated document
    );

    res.send(updatedVideo);
  } catch (error) {
    res.send(error.message);
  }
};
const my_al = async (req, res) => {
  try {
    const videos = await Vedio.find({ user_id: req.user._id }); // this gets all documents
    res.json(videos);
  } catch (e) {
    res.send(e);
  }
};

const videoById = async (req, res) => {
   const videoId = req.params.id;
  try {
    const videos = await Vedio.findByIdAndUpdate(videoId,{
       $addToSet: { viewedBy: req.user._id },
       });
    res.json(videos);
  } catch (e) {
    res.send(e);
  }
};
const al = async (req, res) => {
  try {
    const videos = await Vedio.find();
    res.json(videos);
  } catch (e) {
    res.send(e);
  }
};
const Like = async (req, res) => {
  console.log("fd");
  try {
    const { videoId } = req.body;
    data = await Vedio.findByIdAndUpdate(videoId, {
      $addToSet: { likedBy: req.user._id },
      $pull: { disLikedBy: req.user._id },
    });
    console.log("fd");
    res.json("done");
  } catch (e) {
    res.send(e);
  }
};

const Dislike = async (req, res) => {
  try {
    const { videoId } = req.body;
    data = await Vedio.findByIdAndUpdate(videoId, {
      $pull: { likedBy: req.user._id },
      $addToSet: { disLikedBy: req.user._id },
    });

    res.json(data);
  } catch (e) {
    res.send(e);
  }
};

const Delete = async (req, res) => {
  try {
    const videoId = req.params.id;

    video_data = await Vedio.findById(videoId);
    console.log(video_data)
    if (video_data.user_id != req.user._id) {
      res.send("ruko zra sabar ");
    }


    const DeletedVideo = await Vedio.findByIdAndDelete(
      videoId
    );

    res.send(DeletedVideo);
  } catch (error) {
    res.send(error.message);
  }
};
const category = async (req, res) => {
  try {
    const c = req.params.c;
    video_data = await Vedio.find({category:c});
    res.send(video_data);
  } catch (error) {
    res.send(error.message);
  }
};
const tag = async (req, res) => {
  try {
    const c = req.params.c;
    video_data = await Vedio.find({tags:c});
    res.send(video_data);
  } catch (error) {
    res.send(error.message);
  }
};

// // Delete from Cloudinary
//     await cloudinary.uploader.destroy(video.videoId, { resource_type: "video" });
//     await cloudinary.uploader.destroy(video.thumbnmailId);
module.exports = { upload, update, my_al, Like, Dislike, Delete,category,tag,al,videoById};
