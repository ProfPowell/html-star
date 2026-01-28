// matrix-hono.ts
import { Hono } from 'hono';
import { parseMatrixPath, getSegmentParams, flattenParams } from './matrix-params.js';

const app = new Hono();

// Middleware
app.use('*', async (c, next) => {
	const url = new URL(c.req.url);
	const matrixPath = parseMatrixPath(url.pathname);

	c.set('matrixPath', matrixPath);
	c.set('matrixParams', flattenParams(matrixPath));
	c.set('getMatrixParams', (seg: string | number) => getSegmentParams(matrixPath, seg));

	await next();
});

// Route with pattern matching on clean segments
app.get('/users/:id/posts', (c) => {
	const getParams = c.get('getMatrixParams');
	return c.json({
		userId: c.req.param('id'),
		userParams: getParams('users'),
		postParams: getParams('posts'),
	});
});

export default app;