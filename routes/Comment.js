// routes/commentRoutes.js
import { Router } from "express";
import * as comment from "../controllers/Comment.js";
import * as auth from "../middlewares/auth.js";

const router = Router();

// 取得文章留言
router.get("/:id/comments", comment.getCommentsByArticle);

// 新增留言（需要登入）
router.post("/:id/comments", auth.token, comment.addComment);

// 刪除留言（需要登入）
router.delete("/:articleId/comments/:commentId", auth.token, comment.deleteComment);


export default router;
