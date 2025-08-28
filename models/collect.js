import { Schema, model } from "mongoose";

const schema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "users",
      required: [true, "使用者 ID 是必填的"],
    },
    posts: [
      {
        type: Schema.Types.ObjectId,
        ref: "posts", // 這裡對應你的貼文 collection
        required: [true, "貼文 ID 是必填的"],
      },
    ],
  },
  {
    versionKey: false,
    timestamps: true, // 保留收藏時間
  }
);

export default model("favorites", schema);
