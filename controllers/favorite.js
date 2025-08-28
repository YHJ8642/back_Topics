import Favorite from '../models/favorite.js'
// import Article from '../models/article.js'

export const getAll = async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user._id }).populate('post') // 取得貼文完整資料
    res.json({ success: true, favorites })
  } catch (err) {
    res.status(500).json({ success: false, message: '取得收藏失敗' })
  }
}

export const add = async (req, res) => {
  try {
    const { postId } = req.body
    const exists = await Favorite.findOne({ user: req.user._id, post: postId })
    if (exists) return res.status(400).json({ success: false, message: '已經收藏過了' })

    const favorite = await Favorite.create({ user: req.user._id, post: postId })
    // 重要：需要 populate post 資料才能讓前端正確識別
    const populatedFavorite = await Favorite.findById(favorite._id).populate('post')
    res.json({ success: true, favorite: populatedFavorite })
  } catch (err) {
    console.error('新增收藏錯誤:', err)
    res.status(500).json({ success: false, message: '新增收藏失敗' })
  }
}

export const remove = async (req, res) => {
  try {
    const { favoriteId } = req.params
    const favorite = await Favorite.findById(favoriteId)

    // 確認收藏存在且屬於當前用戶
    if (!favorite) {
      return res.status(404).json({ success: false, message: '收藏不存在' })
    }

    if (favorite.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: '無權限移除此收藏' })
    }

    await Favorite.findByIdAndDelete(favoriteId)
    res.json({ success: true, message: '已移除收藏' })
  } catch (err) {
    console.error('移除收藏錯誤:', err)
    res.status(500).json({ success: false, message: '移除收藏失敗' })
  }
}
