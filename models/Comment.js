// models/Comment.js
import { Schema, model } from 'mongoose'

const commentSchema = new Schema({
  articleId: { type: Schema.Types.ObjectId, ref: "Article", required: true },
  user: {
    _id: { type: Schema.Types.ObjectId, ref: "User" },
    account: String
  },
  content: { type: String, required: true },
}, { versionKey: false, timestamps: true });


export default model("Comment", commentSchema);
