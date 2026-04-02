import { Hono } from 'hono';
import * as userController from '../controllers/user.controller';

const userRoutes = new Hono();

userRoutes.get('/me', userController.getCurrentUser);
userRoutes.post('/me/bootstrap', userController.getCurrentUser);
userRoutes.get('/:username', userController.getUserByUsername);
userRoutes.put('/me', userController.updateUser);

export { userRoutes };
