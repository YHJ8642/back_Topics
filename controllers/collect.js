import Favorite from "../models/collect.js";
import Post from "../models/article.js"; // 你的貼文 model
import { StatusCodes } from "http-status-codes";

// 新增收藏（單一貼文）
export const addFavorite = async (req, res) => {
  try {
    const { postId } = req.body;

    // 檢查貼文存在
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "貼文不存在",
      });
    }

    // 找出或建立收藏資料
    let favorite = await Favorite.findOne({ user: req.user._id });
    if (!favorite) {
      favorite = await Favorite.create({
        user: req.user._id,
        posts: [postId],
      });
    } else {
      // 如果已收藏，避免重複
      if (favorite.posts.includes(postId)) {
        return res.status(StatusCodes.BAD_REQUEST).json({
          success: false,
          message: "已經收藏過此貼文",
        });
      }
      favorite.posts.push(postId);
      await favorite.save();
    }

    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "收藏成功",
    });
  } catch (error) {
    console.error(error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "伺服器內部錯誤",
    });
  }
};

// 取得我的收藏
export const getMyFavorites = async (req, res) => {
  try {
    const favorite = await Favorite.findOne({ user: req.user._id })
      .populate("posts")
      .sort({ createdAt: -1 });

    res.status(StatusCodes.OK).json({
      success: true,
      message: "",
      result: favorite ? favorite.posts : [],
    });
  } catch (error) {
    console.error(error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "伺服器內部錯誤",
    });
  }
};

// 取消收藏
export const removeFavorite = async (req, res) => {
  try {
    const { postId } = req.params;

    const favorite = await Favorite.findOne({ user: req.user._id });
    if (!favorite) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "沒有收藏紀錄",
      });
    }

    favorite.posts = favorite.posts.filter(
      (id) => id.toString() !== postId
    );
    await favorite.save();

    res.status(StatusCodes.OK).json({
      success: true,
      message: "已取消收藏",
    });
  } catch (error) {
    console.error(error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "伺服器內部錯誤",
    });
  }
};
