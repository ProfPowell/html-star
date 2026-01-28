// matrix-params.js - Works everywhere (browser, Node, Deno)

/**
 * Parse a path with matrix parameters
 * @param {string} path - e.g., "/users;sort=name/123;fields=a,b/posts"
 * @returns {Array<{segment: string, params: Record<string, string>}>}
 */
export function parseMatrixPath(path) {
	return path.split('/').filter(Boolean).map(part => {
		const [segment, ...paramParts] = part.split(';');
		const params = {};

		for (const p of paramParts) {
			const eq = p.indexOf('=');
			if (eq === -1) {
				params[decodeURIComponent(p)] = true; // flag parameter
			} else {
				params[decodeURIComponent(p.slice(0, eq))] = decodeURIComponent(p.slice(eq + 1));
			}
		}

		return { segment: decodeURIComponent(segment), params };
	});
}

/**
 * Build a path with matrix parameters
 * @param {Array<{segment: string, params?: Record<string, string>}>} segments
 * @returns {string}
 */
export function buildMatrixPath(segments) {
	return '/' + segments.map(({ segment, params = {} }) => {
		const encoded = encodeURIComponent(segment);
		const paramStr = Object.entries(params)
			.map(([k, v]) => v === true
				? encodeURIComponent(k)
				: `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
			.join(';');
		return paramStr ? `${encoded};${paramStr}` : encoded;
	}).join('/');
}

/**
 * Get matrix params for a specific segment by name or index
 */
export function getSegmentParams(parsed, target) {
	const seg = typeof target === 'number'
		? parsed[target]
		: parsed.find(s => s.segment === target);
	return seg?.params ?? {};
}

/**
 * Flatten all matrix params (loses segment scope but useful for simple cases)
 */
export function flattenParams(parsed) {
	return parsed.reduce((acc, { params }) => ({ ...acc, ...params }), {});
}