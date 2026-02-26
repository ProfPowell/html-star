/**
 * Example Express.js server demonstrating html★ server integration patterns
 *
 * Run with: npm start
 * Then visit: http://localhost:3000
 *
 * This example shows two patterns:
 * 1. Full Pages (recommended) - Server always returns complete HTML
 * 2. Server Fragments - Server detects html★ requests and returns partial HTML
 */

import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync } from 'fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;

// Serve static files (html-star from dist)
app.use('/dist', express.static(join(__dirname, '../../dist')));

// Parse form data
app.use(express.urlencoded({ extended: true }));

// Helper to check if request is from html★
function isHtmlStar(req) {
  return req.get('X-Requested-With') === 'htmlstar';
}

// Sample data
const users = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User' },
  { id: 3, name: 'Carol Williams', email: 'carol@example.com', role: 'User' },
];

const posts = [
  { id: 1, title: 'Getting Started with html★', author: 'Alice', date: '2024-01-15' },
  { id: 2, title: 'Server Integration Patterns', author: 'Bob', date: '2024-01-20' },
  { id: 3, title: 'Progressive Enhancement Tips', author: 'Carol', date: '2024-01-25' },
];

// Layout wrapper for full pages
function layout(title, content, activeNav = '') {
  return `<!DOCTYPE html>
<html lang="en" data-transitions>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} - html★ Server Example</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, sans-serif;
      line-height: 1.6;
      display: grid;
      grid-template-columns: 220px 1fr;
      min-height: 100vh;
    }
    nav {
      background: #1e293b;
      color: white;
      padding: 20px;
    }
    nav h1 { font-size: 1.25rem; margin-bottom: 20px; color: #60a5fa; }
    nav ul { list-style: none; }
    nav a {
      display: block;
      padding: 10px;
      color: #94a3b8;
      text-decoration: none;
      border-radius: 6px;
      margin-bottom: 4px;
    }
    nav a:hover { background: #334155; color: white; }
    nav a.active { background: #2563eb; color: white; }
    main { padding: 40px; }
    h2 { margin-bottom: 20px; }
    .card {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 20px;
      margin-bottom: 15px;
    }
    .card h3 { margin-bottom: 8px; }
    .card p { color: #64748b; margin: 4px 0; }
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e2e8f0; }
    th { background: #f8fafc; }
    .badge {
      display: inline-block;
      padding: 2px 8px;
      background: #dbeafe;
      color: #1e40af;
      border-radius: 4px;
      font-size: 0.8rem;
    }
    form { max-width: 400px; }
    label { display: block; margin-bottom: 5px; font-weight: 500; }
    input, select { width: 100%; padding: 10px; margin-bottom: 15px; border: 1px solid #e2e8f0; border-radius: 6px; }
    button { background: #2563eb; color: white; padding: 10px 20px; border: none; border-radius: 6px; cursor: pointer; }
    button:hover { background: #1d4ed8; }
    .success { background: #d1fae5; padding: 15px; border-radius: 6px; color: #065f46; margin-bottom: 20px; }
    #toast { position: fixed; bottom: 20px; right: 20px; }
    .toast-msg { background: #ef4444; color: white; padding: 15px 20px; border-radius: 6px; margin-top: 10px; }

    #content { view-transition-name: main-content; }
    ::view-transition-old(main-content) { animation: fade-out 0.15s ease-out; }
    ::view-transition-new(main-content) { animation: fade-in 0.15s ease-in; }
    @keyframes fade-out { to { opacity: 0; } }
    @keyframes fade-in { from { opacity: 0; } }
  </style>
</head>
<body>
  <!-- Navigation uses Pattern A: Full Pages -->
  <!-- Server always returns complete HTML, client extracts #content -->
  <nav data-target="#content" data-select="#content" data-push>
    <h1>html★ Server</h1>
    <ul>
      <li><a href="/" class="${activeNav === 'home' ? 'active' : ''}">Home</a></li>
      <li><a href="/users" class="${activeNav === 'users' ? 'active' : ''}">Users</a></li>
      <li><a href="/posts" class="${activeNav === 'posts' ? 'active' : ''}">Posts</a></li>
      <li><a href="/contact" class="${activeNav === 'contact' ? 'active' : ''}">Contact</a></li>
      <li><a href="/fragments" class="${activeNav === 'fragments' ? 'active' : ''}">Fragments Demo</a></li>
    </ul>
  </nav>

  <main id="content">
    ${content}
  </main>

  <!-- Toast container for retarget demo -->
  <div id="toast"></div>

  <script type="module" src="/dist/html-star.js"></script>
</body>
</html>`;
}

// ============================================
// Pattern A: Full Pages (Recommended)
// Server always returns complete HTML
// ============================================

app.get('/', (req, res) => {
  const content = `
    <h2>html★ Server Integration Demo</h2>
    <p>This example demonstrates two server integration patterns:</p>

    <div class="card">
      <h3>Pattern A: Full Pages (Recommended)</h3>
      <p>Navigate to Users, Posts, or Contact to see this pattern in action.</p>
      <p>The server <strong>always</strong> returns complete HTML pages. The client uses <code>data-select="#content"</code> to extract just the main content.</p>
      <p>This works with JS disabled (progressive enhancement) and requires no server-side detection.</p>
    </div>

    <div class="card">
      <h3>Pattern B: Server Fragments</h3>
      <p>Navigate to "Fragments Demo" to see this pattern in action.</p>
      <p>The server detects <code>X-Requested-With: htmlstar</code> and returns partial HTML.</p>
      <p>This reduces bandwidth but requires server-side logic and proper <code>Vary</code> headers.</p>
    </div>
  `;
  res.send(layout('Home', content, 'home'));
});

app.get('/users', (req, res) => {
  const content = `
    <h2>Users</h2>
    <p>Pattern A: Full page response. Server returns complete HTML, client extracts #content.</p>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
        </tr>
      </thead>
      <tbody>
        ${users.map(u => `
          <tr>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td><span class="badge">${u.role}</span></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
  res.send(layout('Users', content, 'users'));
});

app.get('/posts', (req, res) => {
  const content = `
    <h2>Posts</h2>
    <p>Pattern A: Full page response. Server returns complete HTML, client extracts #content.</p>
    ${posts.map(p => `
      <div class="card">
        <h3>${p.title}</h3>
        <p>By ${p.author} on ${p.date}</p>
      </div>
    `).join('')}
  `;
  res.send(layout('Posts', content, 'posts'));
});

app.get('/contact', (req, res) => {
  const content = `
    <h2>Contact</h2>
    <p>Pattern A: Full page response. Try submitting the form!</p>

    <form method="POST" action="/contact" data-target="#content" data-select="#content">
      <label for="name">Name</label>
      <input type="text" id="name" name="name" required>

      <label for="email">Email</label>
      <input type="email" id="email" name="email" required>

      <label for="message">Message</label>
      <input type="text" id="message" name="message" required>

      <button type="submit">Send Message</button>
    </form>
  `;
  res.send(layout('Contact', content, 'contact'));
});

// POST handler with X-HTMLStar-Redirect response header demo
app.post('/contact', (req, res) => {
  console.log('Contact form submitted:', req.body);

  // Simulate processing...

  if (isHtmlStar(req)) {
    // Use X-HTMLStar-Redirect for client-side redirect after form submission
    res.set('X-HTMLStar-Redirect', '/contact/success');
    return res.send('');
  }

  // Regular redirect for non-JS requests
  res.redirect('/contact/success');
});

app.get('/contact/success', (req, res) => {
  const content = `
    <h2>Message Sent!</h2>
    <div class="success">
      <p>Thank you for your message. We'll get back to you soon.</p>
    </div>
    <p><a href="/contact">Send another message</a></p>
  `;
  res.send(layout('Success', content, 'contact'));
});

// ============================================
// Pattern B: Server Fragments (Optimization)
// Server detects html★ and returns partial HTML
// ============================================

app.get('/fragments', (req, res) => {
  const content = `
    <h2>Fragments Demo</h2>
    <p>This page demonstrates Pattern B: Server fragments.</p>

    <div class="card">
      <h3>How it works</h3>
      <p>Click the buttons below. When JavaScript is enabled, the server detects
      <code>X-Requested-With: htmlstar</code> and returns only the fragment HTML.</p>
      <p>When JavaScript is disabled, it returns the full page (progressive enhancement).</p>
    </div>

    <div style="display: flex; gap: 10px; margin: 20px 0;">
      <a href="/fragments/stats" data-target="#fragment-target" data-push>
        <button type="button">Load Stats (Fragment)</button>
      </a>
      <a href="/fragments/chart" data-target="#fragment-target" data-push>
        <button type="button">Load Chart (Fragment)</button>
      </a>
    </div>

    <div id="fragment-target" class="card">
      <p>Content will be loaded here...</p>
    </div>

    <hr style="margin: 30px 0; border: none; border-top: 1px solid #e2e8f0;">

    <h3>Retarget Demo</h3>
    <p>This button triggers an "error" that gets redirected to the toast area using <code>X-HTMLStar-Retarget</code>:</p>

    <a href="/fragments/error" data-target="#fragment-target">
      <button type="button">Trigger Error (Retargeted to Toast)</button>
    </a>
  `;
  res.send(layout('Fragments Demo', content, 'fragments'));
});

// Fragment endpoints - return partial HTML for html★ requests
app.get('/fragments/stats', (req, res) => {
  const fragment = `
    <h3>Server Stats</h3>
    <p><strong>Uptime:</strong> 99.9%</p>
    <p><strong>Requests today:</strong> 1,234</p>
    <p><strong>Active users:</strong> 42</p>
  `;

  if (isHtmlStar(req)) {
    // Pattern B: Return fragment only
    res.set('Vary', 'X-Requested-With');
    return res.send(fragment);
  }

  // Full page for non-JS requests
  res.send(layout('Stats', `<div class="card">${fragment}</div>`, 'fragments'));
});

app.get('/fragments/chart', (req, res) => {
  const fragment = `
    <h3>Performance Chart</h3>
    <div style="display: flex; gap: 10px; align-items: flex-end; height: 100px;">
      <div style="width: 40px; height: 60%; background: #60a5fa;"></div>
      <div style="width: 40px; height: 80%; background: #60a5fa;"></div>
      <div style="width: 40px; height: 45%; background: #60a5fa;"></div>
      <div style="width: 40px; height: 90%; background: #60a5fa;"></div>
      <div style="width: 40px; height: 70%; background: #60a5fa;"></div>
    </div>
    <p style="margin-top: 10px; color: #64748b;">Last 5 days performance</p>
  `;

  if (isHtmlStar(req)) {
    res.set('Vary', 'X-Requested-With');
    return res.send(fragment);
  }

  res.send(layout('Chart', `<div class="card">${fragment}</div>`, 'fragments'));
});

// Retarget demo - sends content to toast instead of intended target
app.get('/fragments/error', (req, res) => {
  const errorHtml = `<div class="toast-msg">Something went wrong! This error was retargeted to the toast area.</div>`;

  if (isHtmlStar(req)) {
    // Retarget the response to #toast instead of the original target
    res.set('X-HTMLStar-Retarget', '#toast');
    return res.send(errorHtml);
  }

  // For non-JS, show on the page
  res.send(layout('Error', `<div class="card">${errorHtml}</div>`, 'fragments'));
});

// Start server
app.listen(PORT, () => {
  console.log(`
html★ Server Example running at http://localhost:${PORT}

This example demonstrates:
- Pattern A (Full Pages): /, /users, /posts, /contact
- Pattern B (Server Fragments): /fragments/*
- Response Headers: X-HTMLStar-Redirect, X-HTMLStar-Retarget

Try with JavaScript enabled and disabled to see progressive enhancement!
  `);
});
