const PostModel = require("../modeleBD/post.model");
const { post } = require("../routes/post.route");

module.exports.getPost = async (req, res) => {
  const posts = await PostModel.find();
  res.status(200).json(posts);
};

module.exports.setPosts = async (req, res) => {
  if (!req.body.message) {
    res.status(400).json({ message: "Add the message" });
  }
  const post = await PostModel.create({
    message: req.body.message,
    author: req.body.author,
  });
  res.status(200).json(post);
};

module.exports.editPosts = async (req, res) => {
  const post = await PostModel.findById(req.params.id);

  if (!post) {
    res.status(400).json("No exit message");
  }
  await PostModel.findByIdAndUpdate(post, req.body, {
    new: true,
  });
  res.status(200).json("Post updated successefully");
};

module.exports.deletePost = async (req, res) => {
  const post = await PostModel.findById(req.params.id);

  if (!post) {
    res.status(400).json({ message: "No corresponding post or Id" });
  }

  await post.deleteOne();
  res.status(200).json({ message: "Post deleted : " + req.params.id });
};

// (req, res) => {
//   console.log(req.body);
//   res.json({ message: req.body.message });
// }
