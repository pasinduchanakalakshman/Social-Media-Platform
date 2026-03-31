import express from 'express';
import * as postController from '../controllers/postController.js';
import { verifyToken } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// Define public endpoints (Reading posts doesn't require login)
router.get('/', postController.getPosts);
router.get('/:id', postController.getPost);

// Define protected endpoints (Creating, updating, deleting requires a JWT)
// Add upload.single('image') to capture multipart form fields named 'image'
router.post('/', verifyToken, upload.single('image'), postController.createPost);
router.put('/:id', verifyToken, postController.updatePost);
router.delete('/:id', verifyToken, postController.deletePost);

export default router;
