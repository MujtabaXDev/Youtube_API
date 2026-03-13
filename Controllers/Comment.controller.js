const Comment = require("../Models/Comment.model");
const cloudinary = require("cloudinary").v2;
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const upload_comment = async (req, res) => {
  const { video_id, Comment_text } = req.body;
  try {
    // upload image to cloudinary

    const upload_comment = new Comment({
      video_id,
      Comment_text,
      user_id: req.user._id,
    });
    await upload_comment.save();
    res.send(upload_comment);
  } catch (error) {
    res.send(error.message);
    return "hi how are u";
  }
};
const update_comment = async (req, res) => {
  const comment_id = req.params.id;
  const { Comment_text } = req.body;
  try {
    // upload image to cloudinary
    const comment_data = await Comment.findById(comment_id);
    const x = comment_data.toObject();
    if (x.user_id != req.user._id) {
      res.send("excuse me who are u to update this message");
    }
    comment_data.Comment_text = Comment_text;
    const Updated_comment = await Comment.findByIdAndUpdate(
      comment_id,
      comment_data,
    );
    res.send(Updated_comment);
  } catch (error) {
    res.send(error.message);
  }
};

const delete_comment = async (req, res) => {
  const comment_id = req.params.id;
  try {
    // upload image to cloudinary
    const comment_data = await Comment.findById(comment_id);
    const x = comment_data.toObject();
    if (x.user_id != req.user._id) {
      res.send("excuse me who are u to delete this message");
    }
    const delete_comment = await Comment.findByIdAndDelete(comment_id);
    res.send(delete_comment);
  } catch (error) {
    res.send(error.message);
  }
};

module.exports = { upload_comment, delete_comment, update_comment };
