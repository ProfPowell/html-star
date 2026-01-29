import { defineConfig } from 'vite';
import { resolve } from 'path';

// Mock data for API endpoints
const users = [
  { name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin' },
  { name: 'Bob Smith', email: 'bob@example.com', role: 'Editor' },
  { name: 'Carol Davis', email: 'carol@example.com', role: 'Viewer' },
  { name: 'David Wilson', email: 'david@example.com', role: 'Editor' },
  { name: 'Emma Brown', email: 'emma@example.com', role: 'Viewer' },
  { name: 'Frank Miller', email: 'frank@example.com', role: 'Admin' },
];

// SSE clients for live notifications
const sseClients = new Set();

// Plugin to serve source file for dist path in dev mode
function serveSourcePlugin() {
  return {
    name: 'serve-source',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        // Redirect /dist/html-star.js to source
        if (req.url === '/dist/html-star.js') {
          req.url = '/src/index.js';
        }
        next();
      });
    }
  };
}

// API plugin for dev server
function apiPlugin() {
  // Broadcast to all SSE clients
  function broadcast(message) {
    for (const res of sseClients) {
      res.write(`data: ${message}\n\n`);
    }
  }

  // Start periodic notifications
  setInterval(() => {
    const messages = [
      '<div class="notification new">New user signed up!</div>',
      '<div class="notification new">Order #' + Math.floor(Math.random() * 9000 + 1000) + ' received</div>',
      '<div class="notification new">Payment of $' + (Math.random() * 200).toFixed(2) + ' processed</div>',
      '<div class="notification new">New 5-star review received!</div>',
    ];
    broadcast(messages[Math.floor(Math.random() * messages.length)]);
  }, 5000);

  return {
    name: 'api-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.url, 'http://localhost');
        const path = url.pathname;
        const query = Object.fromEntries(url.searchParams);

        // Search users
        if (path === '/api/search') {
          const q = (query.q || '').toLowerCase();
          if (!q) {
            res.setHeader('Content-Type', 'text/html');
            res.end('<div class="no-results"><p>Start typing to search...</p></div>');
            return;
          }

          const results = users.filter(u =>
            u.name.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q)
          );

          if (results.length === 0) {
            res.setHeader('Content-Type', 'text/html');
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

          res.setHeader('Content-Type', 'text/html');
          res.end(html);
          return;
        }

        // Infinite scroll posts
        if (path === '/api/posts') {
          const page = parseInt(query.page) || 1;
          const authors = ['Dave', 'Eve', 'Grace', 'Henry', 'Ivy', 'Jack'];
          const contents = [
            'Just deployed my first html app. The View Transitions API makes everything feel so smooth!',
            'Progressive enhancement done right. No JS? Links still work. With JS? Magic happens.',
            'Under 4KB gzipped and it does everything I need. This is how libraries should be.',
            'The cascade model for attributes is brilliant. Set it once at the container level and forget about it.',
            'Finally replaced my 200KB SPA framework with html. Same features, fraction of the size.',
          ];

          const posts = [];
          for (let i = 0; i < 3; i++) {
            const author = authors[(page * 3 + i) % authors.length];
            const content = contents[(page * 3 + i) % contents.length];
            const hours = page * 3 + i + 3;
            posts.push(`
              <article class="post">
                <header>
                  <span class="post-avatar" aria-hidden="true">${author[0]}</span>
                  <p class="post-meta">
                    <strong class="post-author">${author} User</strong>
                    <time class="post-time">${hours} hours ago</time>
                  </p>
                </header>
                <p class="post-content">${content}</p>
                <menu class="post-actions">
                  <li><button type="button" class="post-action">${Math.floor(Math.random() * 50)}</button></li>
                  <li><button type="button" class="post-action">${Math.floor(Math.random() * 20)}</button></li>
                  <li><button type="button" class="post-action">${Math.floor(Math.random() * 10)}</button></li>
                </menu>
              </article>
            `);
          }

          if (page < 5) {
            posts.push(`
              <p class="load-more"
                 id="load-more"
                 data-href="/api/posts?page=${page + 1}"
                 data-trigger="visible"
                 data-target="self"
                 data-swap="outer"
                 aria-live="polite">
                Loading more posts...
              </p>
            `);
          } else {
            posts.push(`
              <p class="load-more load-more--end">
                No more posts to load
              </p>
            `);
          }

          res.setHeader('Content-Type', 'text/html');
          res.end(posts.join(''));
          return;
        }

        // Contact form
        if (path === '/api/contact') {
          setTimeout(() => {
            res.setHeader('Content-Type', 'text/html');
            res.end(`
              <div class="success">
                <strong>Message sent!</strong><br>
                Thank you for your message. We'll get back to you soon.
              </div>
            `);
          }, 500);
          return;
        }

        // Subscribe form
        if (path === '/api/subscribe') {
          setTimeout(() => {
            res.setHeader('Content-Type', 'text/html');
            res.end(`
              <div class="success">
                You're subscribed! Check your email to confirm.
              </div>
            `);
          }, 300);
          return;
        }

        // SSE notifications stream
        if (path === '/api/notifications/stream') {
          res.setHeader('Content-Type', 'text/event-stream');
          res.setHeader('Cache-Control', 'no-cache');
          res.setHeader('Connection', 'keep-alive');

          sseClients.add(res);
          res.write('data: <div class="notification">Connected to live updates</div>\n\n');

          req.on('close', () => {
            sseClients.delete(res);
          });
          return;
        }

        // Activity refresh
        if (path === '/api/activity/refresh') {
          const activities = [
            { icon: 'user', iconClass: 'user', text: '<strong>New user</strong> registered: newuser@example.com', time: 'Just now' },
            { icon: 'order', iconClass: 'order', text: '<strong>Order #' + Math.floor(Math.random() * 9000 + 1000) + '</strong> was placed', time: '1 minute ago' },
            { icon: 'alert', iconClass: 'alert', text: '<strong>System:</strong> Backup completed successfully', time: '5 minutes ago' },
          ];

          const html = activities.map(a => `
            <li class="activity-item">
              <span class="activity-icon ${a.iconClass}" aria-hidden="true">${a.icon === 'user' ? '' : a.icon === 'order' ? '' : ''}</span>
              <p class="activity-text">
                ${a.text}
                <time>${a.time}</time>
              </p>
            </li>
          `).join('');

          setTimeout(() => {
            res.setHeader('Content-Type', 'text/html');
            res.end(html);
          }, 300);
          return;
        }

        // Create user
        if (path === '/api/users') {
          setTimeout(() => {
            res.setHeader('Content-Type', 'text/html');
            res.end(`
              <div class="modal-header">
                <h2 style="font-size: 1.2rem;">Success!</h2>
                <button class="modal-close" onclick="document.getElementById('modal').close()">x</button>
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
          return;
        }

        // Create order
        if (path === '/api/orders') {
          setTimeout(() => {
            res.setHeader('Content-Type', 'text/html');
            res.end(`
              <div class="modal-header">
                <h2 style="font-size: 1.2rem;">Order Created!</h2>
                <button class="modal-close" onclick="document.getElementById('modal').close()">x</button>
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
          return;
        }

        // Settings
        if (path === '/api/settings') {
          setTimeout(() => {
            res.setHeader('Content-Type', 'text/html');
            res.end('<div class="success">Settings saved successfully!</div>');
          }, 300);
          return;
        }

        // Reset (danger zone)
        if (path === '/api/reset') {
          setTimeout(() => {
            res.setHeader('Content-Type', 'text/html');
            res.end('<div class="error">This is a demo - nothing was actually reset.</div>');
          }, 500);
          return;
        }

        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [serveSourcePlugin(), apiPlugin()],

  root: '.',
  publicDir: false,

  server: {
    port: 3005,
    host: true,
    open: '/docs/',
    allowedHosts: ['html-star.test'],
  },

  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      name: 'htmlstar',
      formats: ['es', 'umd'],
      fileName: (format) => format === 'es' ? 'html-star.js' : 'html-star.umd.cjs',
    },
    outDir: 'dist',
    emptyDirBeforeWrite: true,
    sourcemap: true,
    minify: false,
  },

  test: {
    environment: 'jsdom',
    include: ['test/unit/**/*.test.js'],
  },
});
