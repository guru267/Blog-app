const mongoose = require("mongoose");
const Blog = require("../model/Blog");
const User = require("../model/User");

// FIXED: populate user so username shows on All Blogs page
const getAllBlogs = async (req, res, next) => {
  let blogs;
  try {
    blogs = await Blog.find().populate("user", "name");
  } catch (e) {
    return res.status(500).json({ message: "Error fetching blogs" });
  }

  if (!blogs) {
    return res.status(404).json({ message: "No blogs found" });
  }

  return res.status(200).json({ blogs });
};

const addBlog = async (req, res, next) => {
  const { title, desc, img, user } = req.body;

  let existingUser;
  try {
    existingUser = await User.findById(user);
  } catch (e) {
    return res.status(500).json({ message: "Error finding user" });
  }

  if (!existingUser) {
    return res.status(400).json({ message: "Unauthorized" });
  }

  const blog = new Blog({
    title,
    desc,
    img,
    user,
    date: new Date(),
  });

  try {
    await blog.save();
    existingUser.blogs.push(blog);
    await existingUser.save();
  } catch (e) {
    console.error("Error saving blog:", e);
    return res.status(500).json({ message: "Error saving blog: " + e.message });
  }

  return res.status(200).json({ blog });
};

const updateBlog = async (req, res, next) => {
  const blogId = req.params.id;
  const { title, desc, description } = req.body;

  let blog;
  try {
    blog = await Blog.findByIdAndUpdate(
      blogId,
      { title, desc: desc || description },
      { new: true }
    );
  } catch (e) {
    return res.status(500).json({ message: "Error updating blog" });
  }

  if (!blog) {
    return res.status(404).json({ message: "Blog not found" });
  }

  return res.status(200).json({ blog });
};

// FIXED: populate user in getById too
const getById = async (req, res, next) => {
  const id = req.params.id;
  let blog;

  try {
    blog = await Blog.findById(id).populate("user", "name");
  } catch (e) {
    return res.status(500).json({ message: "Error fetching blog" });
  }

  if (!blog) {
    return res.status(404).json({ message: "Blog not found" });
  }

  return res.status(200).json({ blog });
};

const deleteBlog = async (req, res, next) => {
  const id = req.params.id;

  try {
    const blog = await Blog.findByIdAndDelete(id).populate("user");

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    const user = blog.user;
    if (user) {
      user.blogs.pull(blog);
      await user.save();
    }

    return res.status(200).json({ message: "Successfully deleted" });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Unable to delete" });
  }
};

const getByUserId = async (req, res, next) => {
  const userId = req.params.id;
  let userBlogs;

  try {
    userBlogs = await User.findById(userId).populate("blogs");
  } catch (err) {
    return res.status(500).json({ message: "Error fetching user blogs" });
  }

  if (!userBlogs) {
    return res.status(404).json({ message: "No Blog Found" });
  }

  return res.status(200).json({ user: userBlogs });
};

module.exports = { getAllBlogs, addBlog, updateBlog, getById, deleteBlog, getByUserId };