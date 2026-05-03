---
title: Fragment Rendering
description: Server-side fragment rendering architecture for html-star
section: Server Patterns
order: 19
prevNextHtml: >-
  <nav class="prev-next-nav" aria-label="Page navigation"
  data-select="#content">
    <layout-grid data-layout-columns="2" data-layout-gap="m">
      <a href="/docs/content-negotiation/" class="nav-link nav-link-prev">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Previous</span>
          <span class="nav-title">Content Negotiation</span>
        </layout-stack>
      </a>
      <a href="/docs/progressive-enhancement/" class="nav-link nav-link-next">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Next</span>
          <span class="nav-title">Progressive Enhancement</span>
        </layout-stack>
      </a>
    </layout-grid>
  </nav>
---

html★'s swap strategies (`inner`, `outer`, `prepend`, `append`, etc.) expect HTML fragments. This guide covers how to structure your server to render them.

## What is a Fragment?

A fragment is an HTML snippet without the document wrapper — no `<!DOCTYPE>`, no `<html>`, no `<head>`, no `<body>`. Just the content that goes inside a swap target.

**Full page:**
```html
<!DOCTYPE html>
<html>
<head><title>Products</title></head>
<body>
  <nav>...</nav>
  <main id="content">
    <div class="product-list">
      <div class="product">Running Shoe - $49</div>
    </div>
  </main>
</body>
</html>
```

**Fragment:**
```html
<div class="product-list">
  <div class="product">Running Shoe - $49</div>
</div>
```

## Two Approaches

### Approach 1: Full Pages + data-select (Recommended)

The server always returns full pages. The client extracts what it needs:

```html
<nav data-target="#content" data-select="#content" data-push>
  <a href="/products?category=shoes">Shoes</a>
</nav>

<main id="content">
  <!-- html★ replaces this -->
</main>
```

**Advantages:**
- No server changes needed
- Progressive enhancement works automatically (no-JS users get full pages)
- Simpler caching (one version per URL)
- Works with static sites

### Approach 2: Server-Side Fragment Detection

The server detects html★ requests and returns only the fragment:

```javascript
app.get('/products', async (req, res) => {
  const products = await db.getProducts(req.query)

  if (req.headers['x-requested-with'] === 'htmlstar') {
    res.set('Vary', 'X-Requested-With')
    return res.send(renderProductList(products))
  }

  res.send(renderFullPage('products', { products }))
})
```

**Advantages:**
- Less bandwidth (no layout HTML transferred)
- Faster parsing (smaller response)
- Server controls exactly what's sent

## Fragment Architecture

```text
┌─────────────────────────────────────┐
│ Route: GET /products?category=shoes │
│                                     │
│ Full page request:                  │
│   → renderPage('products', data)    │
│   → Returns: <html>...<body>...     │
│     <product-list>...</product-list> │
│     ...</body></html>               │
│                                     │
│ html★ fragment request:             │
│   → renderFragment('product-list',  │
│       data)                         │
│   → Returns: <product-list>         │
│     <product-card>...</product-card> │
│     ...</product-list>              │
│                                     │
│ JSON API request:                   │
│   → Returns: { products: [...] }    │
└─────────────────────────────────────┘
```

## Fragment Renderer Pattern

A reusable fragment renderer keeps your route handlers clean:

```javascript
// server/render.js
import { readFileSync } from 'fs'

const templates = {}

function loadTemplate(name) {
  if (!templates[name]) {
    templates[name] = readFileSync(`./templates/${name}.html`, 'utf-8')
  }
  return templates[name]
}

export function renderFragment(templateName, data) {
  const template = loadTemplate(templateName)
  // Simple token replacement — use your preferred template engine
  return Object.entries(data).reduce(
    (html, [key, val]) => html.replaceAll(`{{${key}}}`, val),
    template
  )
}

export function renderPage(pageName, data) {
  const layout = loadTemplate('layout')
  const content = renderFragment(pageName, data)
  return layout.replace('{{content}}', content)
}
```

```javascript
// routes/products.js
import { renderFragment, renderPage } from '../server/render.js'

app.get('/products', async (req, res) => {
  const products = await db.getProducts(req.query)
  const data = { products: products.map(renderProductCard).join('') }

  if (req.headers['x-requested-with'] === 'htmlstar') {
    res.set('Vary', 'X-Requested-With')
    return res.send(renderFragment('product-list', data))
  }

  res.send(renderPage('products', data))
})
```

## When to Use Which

| Scenario | Recommendation |
|:---|:---|
| Static site or simple server | Approach 1 (full pages + `data-select`) |
| Bandwidth-sensitive (mobile, slow networks) | Approach 2 (server fragments) |
| CDN-heavy deployment | Approach 1 (simpler caching) |
| Real-time updates (SSE, polling) | Approach 2 (fragments are natural) |
| Getting started | Always start with Approach 1 |

> **Start simple.** Approach 1 works for most projects. Upgrade to Approach 2 only when you have measurable performance needs.
