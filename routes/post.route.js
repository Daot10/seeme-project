const express = require("express");
const {
  setPosts,
  getPost,
  editPosts,
  deletePost,
} = require("../controllers/post.controller");
const router = express.Router();

router.get("/", getPost);
router.post("/", setPosts);
router.put("/:id", editPosts);
router.delete("/:id", deletePost);

// liked and disliked message of posts
router.patch("/like/:id", (req, res) => {
  res.json({ message: "Post liked on id : " + req.params.id });
});
router.patch("/dislike/:id", (req, res) => {
  res.json({ message: "Post disliked on id : " + req.params.id });
});

module.exports = router;
