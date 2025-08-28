// models/marker.js
import { Schema, model } from "mongoose";

const commentSchema = new Schema({
  user: String,
  content: String,
  createdAt: { type: Date, default: Date.now },
});

const markerSchema = new Schema(
  {
    position: {
      lat: Number,
      lng: Number,
    },
    address: String,
    owner: String,
    comments: [commentSchema],
  },
  { versionKey: false, timestamps: true }
);

export default model("Marker", markerSchema);
