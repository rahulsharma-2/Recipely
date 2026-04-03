import { Hono } from 'hono';
import * as uploadController from '../controllers/upload.controller';

const uploadRoutes = new Hono();

uploadRoutes.post('/', uploadController.upload);

export { uploadRoutes };
