import { Router } from "express";
import * as auth from "../middlewares/auth.js";
import * as favorite from "../controllers/favorite.js"; // 改成新的收藏 controller

const router = Router();

// 新增收藏
router.post("/", auth.token, favorite.addFavorite);

// 取得我的收藏
router.get("/my", auth.token, favorite.getMyFavorites);

// 取消收藏
router.delete("/:postId", auth.token, favorite.removeFavorite);

export default router;
