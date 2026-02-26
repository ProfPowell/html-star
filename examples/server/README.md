# html★ Server Integration Example

This example demonstrates server-side integration patterns with html★.

## Quick Start

```bash
cd examples/server
npm install
npm start
```

Then visit http://localhost:3000

## Patterns Demonstrated

### Pattern A: Full Pages (Recommended)

The homepage, Users, Posts, and Contact pages all use Pattern A:

- Server **always** returns complete HTML pages
- Client uses `data-select="#content"` to extract the main content
- Works with JavaScript disabled (progressive enhancement)
- No server-side detection required
- Simple caching (no Vary header needed)

### Pattern B: Server Fragments

The Fragments Demo page shows Pattern B:

- Server detects `X-Requested-With: htmlstar`
- Returns partial HTML for AJAX requests
- Returns full page for regular requests
- Uses `Vary: X-Requested-With` for proper caching

## Response Headers Demonstrated

### X-HTMLStar-Redirect

The Contact form shows POST-redirect-GET using the redirect header:

```javascript
res.set('X-HTMLStar-Redirect', '/contact/success');
```

### X-HTMLStar-Retarget

The Fragments Demo shows error retargeting:

```javascript
res.set('X-HTMLStar-Retarget', '#toast');
```

This redirects the response content to the toast area instead of the original target.

## Try It

1. Navigate with JavaScript enabled - see smooth View Transitions
2. Disable JavaScript - links still work (progressive enhancement)
3. Submit the contact form - see redirect header in action
4. Click "Trigger Error" on Fragments page - see retarget header in action

## Files

- `server.js` - Express.js server with both patterns
- `package.json` - Dependencies
