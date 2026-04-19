import { Router } from 'express';
import { register, login, getProfile, updateProfile, getUsers, deleteUser } from '../controllers/authController.js';
import { protect, admin } from '../middleware/auth.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.get('/users', protect, admin, getUsers);
router.delete('/users/:id', protect, admin, deleteUser);

export default router;
