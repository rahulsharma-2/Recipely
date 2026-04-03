import { Hono } from 'hono';

const adminRoutes = new Hono();

adminRoutes.get('/', (c) => c.json({ message: 'Admin route placeholder' }));

export { adminRoutes };
