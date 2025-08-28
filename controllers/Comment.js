// controllers/commentController.js
import Comment from "../models/Comment.js";

// 取得文章留言
// ...existing code...
export const getCommentsByArticle = async (req, res) => {
  try {
    const comments = await Comment.find({ articleId: req.params.id })
      .sort({ createdAt: 1 });
    res.json({ comments });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "取得留言失敗" });
  }
};
// ...existing code...

// 新增留言
export const addComment = async (req, res) => {
  const { content } = req.body;
  if (!content || !content.trim()) {
    return res.status(400).json({ message: "留言內容不能為空" });
  }

  try {
    const comment = new Comment({
      articleId: req.params.id,
      content,
      user: {
        _id: req.user._id,
        account: req.user.account
      }
    });
    await comment.save();
    res.status(201).json({ comment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "新增留言失敗" });
  }
};

// 刪除留言
export const deleteComment = async (req, res) => {
  try {
    const { articleId, commentId } = req.params;
    const comment = await Comment.findOne({ _id: commentId, articleId });
    if (!comment) {
      return res.status(404).json({ message: "留言不存在" });
    }
    // 權限檢查
    if (comment.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "你沒有權限刪除這則留言" });
    }
    await Comment.deleteOne({ _id: commentId });
    res.json({ message: "留言已刪除" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "刪除留言失敗" });
  }
};
