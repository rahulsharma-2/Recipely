import { Hono } from 'hono';
import * as postController from '../controllers/post.controller';

const postRoutes = new Hono();

postRoutes.get('/', postController.getPosts);
postRoutes.get('/:id', postController.getPostById);
postRoutes.post('/', postController.createPost);
postRoutes.put('/:id', postController.updatePost);
postRoutes.delete('/:id', postController.deletePost);

export { postRoutes };
