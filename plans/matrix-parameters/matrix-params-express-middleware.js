// matrix-middleware.js
import { parseMatrixPath, getSegmentParams, flattenParams } from './matrix-params.js';

export function matrixParams() {
	return (req, res, next) => {
		// Parse the raw URL path (before Express normalizes it)
		const url = new URL(req.url, `http://${req.headers.host}`);
		req.matrixPath = parseMatrixPath(url.pathname);
		req.matrixParams = flattenParams(req.matrixPath);
		req.getMatrixParams = (segment) => getSegmentParams(req.matrixPath, segment);

		// Rewrite path for routing (strip matrix params)
		req.url = '/' + req.matrixPath.map(s => encodeURIComponent(s.segment)).join('/') + url.search;

		next();
	};
}

// Usage:
// import express from 'express';
// import { matrixParams } from './matrix-middleware.js';
//
// const app = express();
// app.use(matrixParams());
//
// app.get('/users/:id/posts', (req, res) => {
//   const userParams = req.getMatrixParams('users');  // { sort: 'name' }
//   const postParams = req.getMatrixParams('posts');  // { limit: '10' }
//   const allParams = req.matrixParams;               // flattened
// });