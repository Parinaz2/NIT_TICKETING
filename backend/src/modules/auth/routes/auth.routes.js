import express from 'express';
import authController from '../controllers/auth.controller.js';
import authenticate from '../../../shared/middlewares/auth.middleware.js';

const router = express.Router();

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/me', authenticate, authController.getMe);

export default router;