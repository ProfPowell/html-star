/**
 * Development server for html++ examples
 *
 * Provides:
 * - Static file serving
 * - Mock API endpoints
 * - SSE stream for live notifications
 *
 * Usage: node server.js
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

// MIME types
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.map': 'application/json',
};

// Mock data
const users = [
  { name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin' },
  { name: 'Bob Smith', email: 'bob@example.com', role: 'Editor' },
  { name: 'Carol Davis', email: 'carol@example.com', role: 'Viewer' },
  { name: 'David Wilson', email: 'david@example.com', role: 'Editor' },
  { name: 'Emma Brown', email: 'emma@example.com', role: 'Viewer' },
  { name: 'Frank Miller', email: 'frank@example.com', role: 'Admin' },
];

// SSE clients
const sseClients = new Set();

// Send notification to all SSE clients
function broadcast(message) {
  for (const res of sseClients) {
    res.write(`data: ${message}\n\n`);
  }
}

// Start periodic notifications
setInterval(() => {
  const messages = [
    '<div class="notification new">🔔 New user signed up!</div>',
    '<div class="notification new">📦 Order #' + Math.floor(Math.random() * 9000 + 1000) + ' received</div>',
    '<div class="notification new">💰 Payment of $' + (Math.random() * 200).toFixed(2) + ' processed</div>',
    '<div class="notification new">⭐ New 5-star review received!</div>',
  ];
  const message = messages[Math.floor(Math.random() * messages.length)];
  broadcast(message);
}, 5000);

// Parse URL query parameters
function parseQuery(url) {
  const queryIndex = url.indexOf('?');
  if (queryIndex === -1) return {};
  const queryString = url.slice(queryIndex + 1);
  const params = {};
  for (const pair of queryString.split('&')) {
    const [key, value] = pair.split('=');
    params[decodeURIComponent(key)] = decodeURIComponent(value || '');
  }
  return params;
}

// API handlers
const apiHandlers = {
  // Search users
  '/api/search': (req, res, query) => {
    const q = (query.q || '').toLowerCase();
    if (!q) {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end('<div class="no-results"><p>Start typing to search...</p></div>');
      return;
    }

    const results = users.filter(u =>
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q)
    );

    if (results.length === 0) {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end('<div class="no-results"><p>No results found for "' + q + '"</p></div>');
      return;
    }

    const html = results.map(u => `
      <div class="result-item">
        <div class="result-avatar">${u.name[0]}</div>
        <div class="result-info">
          <h3>${u.name.replace(new RegExp(q, 'gi'), '<mark>$&</mark>')}</h3>
          <p>${u.email}</p>
        </div>
      </div>
    `).join('');

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);
  },

  // Get more posts (infinite scroll)
  '/api/posts': (req, res, query) => {
    const page = parseInt(query.page) || 1;
    const authors = ['Dave', 'Eve', 'Grace', 'Henry', 'Ivy', 'Jack'];
    const contents = [
      'Just deployed my first html++ app. The View Transitions API makes everything feel so smooth!',
      'Progressive enhancement done right. No JS? Links still work. With JS? Magic happens.',
      'Under 4KB gzipped and it does everything I need. This is how libraries should be.',
      'The cascade model for attributes is brilliant. Set it once at the container level and forget about it.',
      'Finally replaced my 200KB SPA framework with html++. Same features, fraction of the size.',
    ];

    const posts = [];
    for (let i = 0; i < 3; i++) {
      const author = authors[(page * 3 + i) % authors.length];
      const content = contents[(page * 3 + i) % contents.length];
      posts.push(`
        <div class="post">
          <div class="post-header">
            <div class="post-avatar">${author[0]}</div>
            <div class="post-meta">
              <div class="post-author">${author} User</div>
              <div class="post-time">${page * 3 + i + 3} hours ago</div>
            </div>
          </div>
          <div class="post-content">${content}</div>
          <div class="post-actions">
            <span class="post-action">❤️ ${Math.floor(Math.random() * 50)}</span>
            <span class="post-action">💬 ${Math.floor(Math.random() * 20)}</span>
            <span class="post-action">🔄 ${Math.floor(Math.random() * 10)}</span>
          </div>
        </div>
      `);
    }

    // Add next page loader if not last page
    if (page < 5) {
      posts.push(`
        <div class="load-more"
             data-href="/api/posts?page=${page + 1}"
             data-trigger="visible"
             data-target="#feed"
             data-swap="beforeend"
             data-select=".post">
          Loading more posts...
        </div>
      `);
    } else {
      posts.push(`
        <div class="load-more" style="color: #6b7280;">
          No more posts to load
        </div>
      `);
    }

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(posts.join(''));
  },

  // Contact form
  '/api/contact': (req, res) => {
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(`
        <div class="success">
          <strong>Message sent!</strong><br>
          Thank you for your message. We'll get back to you soon.
        </div>
      `);
    }, 500);
  },

  // Subscribe form
  '/api/subscribe': (req, res) => {
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(`
        <div class="success">
          ✓ You're subscribed! Check your email to confirm.
        </div>
      `);
    }, 300);
  },

  // SSE notifications stream
  '/api/notifications/stream': (req, res) => {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    });

    sseClients.add(res);

    // Send initial message
    res.write('data: <div class="notification">Connected to live updates</div>\n\n');

    // Clean up on close
    req.on('close', () => {
      sseClients.delete(res);
    });
  },

  // Activity refresh
  '/api/activity/refresh': (req, res) => {
    const activities = [
      { icon: 'user', iconClass: 'user', text: '<strong>New user</strong> registered: newuser@example.com', time: 'Just now' },
      { icon: '📦', iconClass: 'order', text: '<strong>Order #' + Math.floor(Math.random() * 9000 + 1000) + '</strong> was placed', time: '1 minute ago' },
      { icon: '⚠️', iconClass: 'alert', text: '<strong>System:</strong> Backup completed successfully', time: '5 minutes ago' },
    ];

    const html = activities.map(a => `
      <div class="activity-item">
        <div class="activity-icon ${a.iconClass}">${a.icon === 'user' ? '👤' : a.icon}</div>
        <div class="activity-text">
          <p>${a.text}</p>
          <time>${a.time}</time>
        </div>
      </div>
    `).join('');

    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(html);
    }, 300);
  },

  // Create user
  '/api/users': (req, res) => {
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(`
        <div class="modal-header">
          <h2 style="font-size: 1.2rem;">Success!</h2>
          <button class="modal-close" onclick="document.getElementById('modal').close()">×</button>
        </div>
        <div class="modal-body">
          <div class="success">User created successfully!</div>
          <button onclick="document.getElementById('modal').close()"
                  style="margin-top: 15px; padding: 10px 20px; background: #2563eb; color: white; border: none; border-radius: 4px; cursor: pointer;">
            Close
          </button>
        </div>
      `);
    }, 500);
  },

  // Create order
  '/api/orders': (req, res) => {
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(`
        <div class="modal-header">
          <h2 style="font-size: 1.2rem;">Order Created!</h2>
          <button class="modal-close" onclick="document.getElementById('modal').close()">×</button>
        </div>
        <div class="modal-body">
          <div class="success">Order #${Math.floor(Math.random() * 9000 + 1000)} has been created.</div>
          <button onclick="document.getElementById('modal').close()"
                  style="margin-top: 15px; padding: 10px 20px; background: #2563eb; color: white; border: none; border-radius: 4px; cursor: pointer;">
            Close
          </button>
        </div>
      `);
    }, 500);
  },

  // Settings
  '/api/settings': (req, res) => {
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end('<div class="success">Settings saved successfully!</div>');
    }, 300);
  },

  // Reset (danger zone)
  '/api/reset': (req, res) => {
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end('<div class="error">This is a demo - nothing was actually reset.</div>');
    }, 500);
  },
};

// Create server
const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  const query = parseQuery(req.url);

  // Handle API requests
  if (url.startsWith('/api/')) {
    const handler = apiHandlers[url];
    if (handler) {
      return handler(req, res, query);
    }
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
    return;
  }

  // Serve static files
  let filePath = path.join(__dirname, url === '/' ? 'examples/spa-nav/index.html' : url);

  // Default to index.html for directories
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1><p>' + filePath + '</p>');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/html' });
        res.end('<h1>500 Server Error</h1>');
      }
      return;
    }

    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║                  html++ Development Server                 ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║  Server running at http://localhost:${PORT}                  ║
║                                                           ║
║  Examples:                                                ║
║  • SPA Nav:         /examples/spa-nav/                    ║
║  • Forms:           /examples/forms/                      ║
║  • Live Search:     /examples/live-search/                ║
║  • Infinite Scroll: /examples/infinite-scroll/            ║
║  • Dashboard:       /examples/dashboard/                  ║
║                                                           ║
║  Press Ctrl+C to stop                                     ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
  `);
});
