// routes/markerRoutes.js
import { Router } from 'express';
import * as markerController from '../controllers/marker.js';
import * as auth from '../middlewares/auth.js';

const router = Router();

// GET 所有 marker
router.get('/', markerController.getAllMarkers);

// POST 新增 marker
router.post('/', auth.token, markerController.createMarker);

// DELETE 刪除 marker
router.delete('/:id', auth.token, markerController.deleteMarker);

// POST 新增留言
router.post('/:id/comments', auth.token, markerController.addComment);

// DELETE 刪除留言
router.delete('/:id/comments/:commentId', auth.token, markerController.deleteComment);

export default router;
