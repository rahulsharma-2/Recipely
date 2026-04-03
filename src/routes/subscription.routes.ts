import { Hono } from 'hono';
import * as subscriptionController from '../controllers/subscription.controller';

const subscriptionRoutes = new Hono();

subscriptionRoutes.get('/', subscriptionController.getSubscriptions);
subscriptionRoutes.post('/', subscriptionController.createSubscription);
subscriptionRoutes.post('/cancel', subscriptionController.cancelSubscription);

export { subscriptionRoutes };
