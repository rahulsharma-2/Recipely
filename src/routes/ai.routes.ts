import { Hono } from 'hono';
import * as aiController from '../controllers/ai.controller';

const aiRoutes = new Hono();

aiRoutes.post('/complete', aiController.generateCompletion);

export { aiRoutes };
