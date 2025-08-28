import { Router } from 'express'
import * as favorite from '../controllers/favorite.js'
import * as auth from '../middlewares/auth.js'

const router = Router()

router.get('/', auth.token, favorite.getAll)         // 取得收藏
router.post('/', auth.token, favorite.add)           // 新增收藏
router.delete('/:favoriteId', auth.token, favorite.remove) // 刪除收藏

export default router
