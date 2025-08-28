// controllers/markerController.js
import Marker from "../models/marker.js";
import { StatusCodes } from "http-status-codes";

// 取得所有標籤
export const getAllMarkers = async (req, res) => {
  try {
    const markers = await Marker.find();
    res.status(StatusCodes.OK).json({
      success: true,
      message: "",
      result: markers,
    });
  } catch (err) {
    console.error(err);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "取得標籤失敗",
      error: err.message,
    });
  }
};

// 新增標籤
export const createMarker = async (req, res) => {
  try {
    const marker = new Marker(req.body);
    await marker.save();
    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "新增標籤成功",
      result: marker,
    });
  } catch (err) {
    console.error(err);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "新增標籤失敗",
      error: err.message,
    });
  }
};

// 新增留言
export const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { user, content } = req.body;

    if (!user || !content) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "使用者與內容為必填欄位",
      });
    }

    const marker = await Marker.findById(id);
    if (!marker) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "找不到標籤",
      });
    }

    const newComment = {
      user,
      content,
      createdAt: new Date(),
    };

    marker.comments.push(newComment);
    await marker.save();

    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "新增留言成功",
      result: newComment,
    });
  } catch (err) {
    console.error(err);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "新增留言失敗",
      error: err.message,
    });
  }
};

// 刪除留言
export const deleteComment = async (req, res) => {
  try {
    const { id, commentId } = req.params;

    const marker = await Marker.findById(id);
    if (!marker) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "找不到標籤",
      });
    }

    marker.comments = marker.comments.filter(
      (comment) => comment._id.toString() !== commentId
    );

    await marker.save();

    res.status(StatusCodes.OK).json({
      success: true,
      message: "留言已刪除",
    });
  } catch (err) {
    console.error(err);
    if (err.message === 'ARTICLE NOT FOUND') {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "留言不存在",
      });
    } else {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: "刪除留言失敗",
        error: err.message,
      });
    }

  }
};

// 刪除標籤
export const deleteMarker = async (req, res) => {
  try {
    const { id } = req.params;
    const marker = await Marker.findByIdAndDelete(id);
    if (!marker) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "找不到標籤",
      });
    }
    res.status(StatusCodes.OK).json({
      success: true,
      message: "標籤已刪除",
    });
  } catch (err) {
    console.error(err);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "刪除標籤失敗",
      error: err.message,
    });
  }
};
