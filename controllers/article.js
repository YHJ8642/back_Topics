import Article from '../models/article.js'
import Comment from '../models/Comment.js'
import { StatusCodes } from 'http-status-codes'
import validator from 'validator'

export const create = async (req, res) => {
  try {
    const category = typeof req.body.category === 'string'
      ? JSON.parse(req.body.category)
      : req.body.category

    const article = await Article.create({
      user: req.user._id,
      title: req.body.title,
      location: req.body.location,
      description: req.body.description,
      category,
      release: req.body.release,
      image: req.file?.path,
      clickCount: 0, // 初始化點擊數
    })

    res.status(StatusCodes.CREATED).json({
      success: true,
      message: '文章建立成功',
      article,
    })
  } catch (error) {
    console.log('controllers/article.js create')
    console.error(error)
    if (error.name === 'ValidationError') {
      const key = Object.keys(error.errors)[0]
      res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: error.errors[key].message,
      })
    } else {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: '伺服器內部錯誤',
      })
    }
  }
}

export const getAll = async (req, res) => {
  try {
    const articles = await Article.find().lean()
    // 加入留言數
    for (const article of articles) {
      article.commentCount = await Comment.countDocuments({ articleId: article._id })
    }
    res.status(StatusCodes.OK).json({
      success: true,
      message: '文章列表取得成功',
      articles,
    })
  } catch (error) {
    console.log('controllers/article.js getAll')
    console.error(error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: '伺服器內部錯誤',
    })
  }
}

export const get = async (req, res) => {
  try {
    const articles = await Article.find({ release: true })
      .populate('user', 'account')
      .lean()

    // 加入留言數
    for (const article of articles) {
      article.commentCount = await Comment.countDocuments({ articleId: article._id })
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: '文章列表取得成功',
      articles,
    })
  } catch (error) {
    console.log('controllers/article.js get')
    console.error(error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: '伺服器內部錯誤',
    })
  }
}



export const update = async (req, res) => {
  try {
    if (!validator.isMongoId(req.params.id)) {
      throw new Error('ARTICLE ID')
    }

    // 解析 category
    const category = typeof req.body.category === 'string' ? JSON.parse(req.body.category) : req.body.category

    const article = await Article.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        category, // 解析後的陣列
        image: req.file?.path,
      },
      {
        new: true,
        runValidators: true,
      },
    ).orFail(new Error('ARTICLE NOT FOUND'))

    res.status(StatusCodes.OK).json({
      success: true,
      message: '文章更新成功',
      article,
    })
  } catch (error) {
    console.log('controllers/article.js update')
    console.error(error)
    if (error.message === 'ARTICLE ID') {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: '無效的文章 ID',
      })
    } else if (error.message === 'ARTICLE NOT FOUND') {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: '文章不存在',
      })
    } else if (error.name === 'ValidationError') {
      const key = Object.keys(error.errors)[0]
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: error.errors[key].message,
      })
    } else {
      return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: '伺服器內部錯誤',
      })
    }
  }
}

export const getId = async (req, res) => {
  try {
    if (!validator.isMongoId(req.params.id)) {
      throw new Error('ARTICLE ID')
    }

    const article = await Article.findByIdAndUpdate(
      req.params.id,
      { $inc: { clickCount: 1 } }, // 每次取得文章就 +1
      { new: true }
    ).populate('user', 'account')

    if (!article) throw new Error('ARTICLE NOT FOUND')

    // 加入留言數
    article.commentCount = await Comment.countDocuments({ articleId: article._id })

    res.status(StatusCodes.OK).json({
      success: true,
      message: '文章取得成功',
      article,
    })
  } catch (error) {
    console.log('controllers/article.js getId')
    console.error(error)
    if (error.message === 'ARTICLE ID') {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: '無效的文章 ID',
      })
    } else if (error.message === 'ARTICLE NOT FOUND') {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: '文章不存在',
      })
    } else {
      return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: '伺服器內部錯誤',
      })
    }
  }
}

export const getUser = async (req, res) => {
  try {
    const articles = await Article.find({ user: req.user._id })
    res.status(StatusCodes.OK).json({
      success: true,
      message: '使用者文章列表取得成功',
      articles,
    })
  } catch (error) {
    console.log('controllers/article.js getAll')
    console.error(error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: '伺服器內部錯誤',
    })
  }
}
export const remove = async (req, res) => {
  try {
    // 驗證 MongoDB ID
    if (!validator.isMongoId(req.params.id)) {
      throw new Error('ARTICLE ID')
    }

    const article = await Article.findByIdAndDelete(req.params.id)
      .orFail(new Error('ARTICLE NOT FOUND'))

    res.status(StatusCodes.OK).json({
      success: true,
      message: '文章刪除成功',
      article
    })
  } catch (error) {
    console.log('controllers/article.js remove')
    console.error(error)

    if (error.message === 'ARTICLE ID') {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: '無效的文章 ID'
      })
    } else if (error.message === 'ARTICLE NOT FOUND') {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: '文章不存在'
      })
    } else {
      return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: '伺服器內部錯誤'
      })
    }
  }
}
