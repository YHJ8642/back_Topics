import { Schema, model } from 'mongoose'

const favoriteSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'users',
    required: true
  },
  post: {
    type: Schema.Types.ObjectId,
    ref: 'articles',
    required: true
  }
}, { versionKey: false, timestamps: true },)

export default model('favorites', favoriteSchema)
