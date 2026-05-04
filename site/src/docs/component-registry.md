---
title: Component Registry
description: Server-side web component rendering for html-star backends
section: Server Patterns
order: 21
prevNextHtml: >-
  <nav class="prev-next-nav" aria-label="Page navigation"
  data-select="#content">
    <layout-grid data-layout-columns="2" data-layout-gap="m">
      <a href="/docs/progressive-enhancement/" class="nav-link nav-link-prev">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Previous</span>
          <span class="nav-title">Progressive Enhancement</span>
        </layout-stack>
      </a>
      <span></span>
    </layout-grid>
  </nav>
---

html★ is a client-side library — it doesn't render HTML on the server. But html★ backends that use web components need a way to expand `<product-card>` into real HTML server-side. A component registry solves this.

## The Problem

You write your UI with custom elements:

```html
<product-card slug="running-shoe"></product-card>
```

On the client, the Custom Element definition renders this into real HTML. But on the server — for initial page loads, for html★ fragments, for no-JS users — the tag is empty. You need server-side rendering.

## The Registry Pattern

A component registry maps tag names to render functions:

```javascript
// server/components.js
export const registry = {
  'product-card': (attrs, children) => `
    <product-card>
      <h3>${attrs.title}</h3>
      <p>${attrs.price}</p>
      ${children}
    </product-card>
  `,

  'user-avatar': (attrs) => `
    <user-avatar>
      <img src="/avatars/${attrs.user}.jpg"
           alt="${attrs.name}"
           width="40" height="40">
    </user-avatar>
  `,

  'price-tag': (attrs) => `
    <price-tag>
      <data value="${attrs.amount}">$${parseFloat(attrs.amount).toFixed(2)}</data>
    </price-tag>
  `
}
```

## Fragment Renderer

Combine the registry with a fragment renderer:

```javascript
// server/render.js
import { registry } from './components.js'

export function renderComponent(tagName, attrs = {}, children = '') {
  const renderer = registry[tagName]
  if (!renderer) return `<${tagName}>${children}</${tagName}>`
  return renderer(attrs, children)
}

export function renderFragment(template, data) {
  // Replace component placeholders with rendered HTML
  return template.replace(
    /<(\w+-\w+)([^>]*)>([\s\S]*?)<\/\1>/g,
    (match, tag, attrStr, children) => {
      const attrs = parseAttrs(attrStr)
      return renderComponent(tag, { ...attrs, ...data }, children)
    }
  )
}

function parseAttrs(str) {
  const attrs = {}
  str.replace(/(\w+)="([^"]*)"/g, (_, key, val) => { attrs[key] = val })
  return attrs
}
```

## Using with html★

Route handlers use the registry for both full pages and fragments:

```javascript
app.get('/products/:slug', async (req, res) => {
  const product = await db.getProduct(req.params.slug)

  const cardHtml = renderComponent('product-card', {
    title: product.name,
    price: product.price
  })

  if (req.headers['x-requested-with'] === 'htmlstar') {
    res.set('Vary', 'X-Requested-With')
    return res.send(cardHtml)
  }

  res.send(renderPage('product', { content: cardHtml }))
})
```

## Implementation Options

You don't need to build a registry from scratch. Several libraries handle server-side custom element rendering:

### Option 1: enhance-ssr

The `@enhance/ssr` package is a standalone SSR engine for web components. No framework lock-in — it's a single npm package:

```javascript
import enhance from '@enhance/ssr'

const html = enhance({
  elements: {
    'product-card': ({ html, state }) => html`
      <h3>${state.attrs.title}</h3>
      <p>${state.attrs.price}</p>
    `
  },
  initialState: { product },
  bodyContent: true  // fragment mode — no document wrapper
})

const fragment = html`<product-card title="${product.name}" price="${product.price}"></product-card>`
```

### Option 2: Lit SSR

If you use Lit for your client-side components, `@lit-labs/ssr` can render them server-side:

```javascript
import { render } from '@lit-labs/ssr'
import { html } from 'lit'
import './components/product-card.js'

const result = render(html`<product-card .product=${product}></product-card>`)
```

### Option 3: Minimal Custom (Recommended for small projects)

For small projects, a 50-line registry is all you need. The render functions are just template literals — no library required.

## Best Practices

1. **Keep render functions pure.** They take data in, return HTML out. No side effects, no database calls.

2. **Match client and server output.** The server-rendered HTML should match what the client-side Custom Element produces. This prevents content flash when components upgrade.

3. **Use light DOM.** Render into the custom element's light DOM (not shadow DOM) so the HTML is visible without JavaScript and html★ can swap it.

4. **Progressive enhancement.** Server renders the readable HTML. Client-side Custom Element adds interactivity (event handlers, animations, etc.) without replacing the content.

```javascript
// Good: enhances existing content
class ProductCard extends HTMLElement {
  connectedCallback() {
    this.querySelector('button').addEventListener('click', this.addToCart)
  }
}

// Avoid: replaces server-rendered content
class ProductCard extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<h3>${this.getAttribute('title')}</h3>` // destroys server HTML
  }
}
```
