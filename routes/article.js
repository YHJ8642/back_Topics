import { Router } from 'express'
import * as auth from '../middlewares/auth.js'
import * as article from '../controllers/article.js'
import upload from '../middlewares/upload.js'

const router = Router()

router.get('/', article.get)
router.get('/all', auth.token, article.getAll)
router.get('/user', auth.token, article.getUser)
router.get('/:id', article.getId)
router.post('/', auth.token, upload, article.create)
router.patch('/:id', auth.token, upload, article.update)
router.delete('/:id', auth.token, article.remove) // ← 新增刪除功能

export default router
