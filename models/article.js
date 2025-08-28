import { Schema, model } from 'mongoose'

const schema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'users',
      required: [true, '使用者ID是必填']
    },
    title: {
      type: String,
      required: [true, '文章名稱是必填的'],
      trim: true,
      minlength: [1, '文章標題至少需要 1 個字元'],
      maxlength: [100, '文章標題最多只能有 100 個字元'],
    },
    location: {
      type: String,
      required: [true, '地址是必填的'],
      maxlength: [100, '地址最長只能有 100 個字元'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, '文章最多只能有 1000 個字元'],
    },
    category: {
      type: [String],
      required: [true, '分類是必填的'],
      enum: {
        values: [
          '時事',
          '美食',
          '服裝',
          '家居用品',
          '娛樂',
          '玩具',
          '食品',
          '寵物',
          '音樂',
          '運動',
          '其他'
        ],
        message: '請選擇有效的分類',
      },
    },
    release: {
      type: Boolean,
      default: true,
      required: [true, '是否發布是必填的'],
    },
    image: {
      type: String,
      required: [true, '文章圖片是必填的'],
    },

    // ✅ 新增點擊量欄位
    clickCount: {
      type: Number,
      default: 0,
    },
  },
  { versionKey: false, timestamps: true },
)

export default model('articles', schema)
