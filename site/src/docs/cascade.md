---
title: Attribute Cascade
description: html-star attributes cascade like CSS
section: Core Concepts
order: 5
prevNextHtml: >-
  <nav class="prev-next-nav" aria-label="Page navigation"
  data-select="#content">
    <layout-grid data-layout-columns="2" data-layout-gap="m">
      <a href="/docs/how-it-works/" class="nav-link nav-link-prev">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Previous</span>
          <span class="nav-title">How It Works</span>
        </layout-stack>
      </a>
      <a href="/docs/inference/" class="nav-link nav-link-next">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Next</span>
          <span class="nav-title">URL &amp; Method Inference</span>
        </layout-stack>
      </a>
    </layout-grid>
  </nav>
---

html★ attributes cascade down the DOM tree like CSS properties. Set once, inherit everywhere.

## The Key Insight

Instead of repeating attributes on every element:

```html
<!-- Without cascade (verbose) -->
<nav>
  <a href="/" data-target="#main" data-push>Home</a>
  <a href="/users" data-target="#main" data-push>Users</a>
  <a href="/settings" data-target="#main" data-push>Settings</a>
</nav>
```

Set them once on the parent:

```html
<!-- With cascade (clean) -->
<nav data-target="#main" data-push>
  <a href="/">Home</a>
  <a href="/users">Users</a>
  <a href="/settings">Settings</a>
</nav>
```

## How It Works

When html★ needs an attribute value, it walks up the DOM tree:

1. Check the element itself
2. Check each parent element up to `<body>`
3. Check the `<html>` element
4. Check `<meta>` tags in the head
5. Use built-in defaults

The first value found wins (nearest ancestor).

## Inheritance Example

```html
<html data-swap="inner">           <!-- Global default -->
  <body data-target="#main">       <!-- All descendants target #main -->
    <nav data-push>                <!-- Nav links push history -->
      <a href="/">Home</a>         <!-- -> #main, pushes -->
      <a href="/users">Users</a>   <!-- -> #main, pushes -->
      <a href="/login"
         data-target="#modal">     <!-- -> #modal (override) -->
        Login
      </a>
    </nav>

    <aside data-target="#sidebar"> <!-- Override for this section -->
      <a href="/help">Help</a>     <!-- -> #sidebar -->
    </aside>
  </body>
</html>
```

## Inheritable Attributes

Not all attributes inherit. Inheritable attributes cascade down from ancestors, while non-inheritable attributes are only read from the element itself.

## Inheritance Reference

The following table lists every attribute recognized by the cascade system and whether it inherits. Inheritable attributes are listed first, followed by non-inheritable ones.

| Attribute | Inherits |
|:---|:---|
| `data-target` | ✓ |
| `data-swap` | ✓ |
| `data-select` | ✓ |
| `data-push` | ✓ |
| `data-replace` | ✓ |
| `data-confirm` | ✓ |
| `data-transitions` | ✓ |
| `data-prefetch` | ✓ |
| `data-cache` | ✓ |
| `data-cache-storage` | ✓ |
| `data-send-headers` | ✓ |
| `data-instant` | ✓ |
| `data-error-target` | ✓ |
| `data-loading-target` | ✓ |
| `data-loading-class` | ✓ |
| `data-queue` | ✓ |
| `data-trigger` | ✗ |
| `data-persist` | ✗ |
| `data-persist-scope` | ✗ |
| `data-href` | ✗ |
| `data-method` | ✗ |
| `data-headers` | ✗ |
| `data-include` | ✗ |
| `data-sse` | ✗ |
| `data-poll` | ✗ |
| `data-oob` | ✗ |
| `data-disable` | ✗ |

## Opting Out

Use an empty string to break inheritance:

```html
<nav data-target="#main" data-push>
  <a href="/dashboard">Dashboard</a>  <!-- AJAX -->
  <a href="/logout" data-target="">Logout</a>  <!-- Full page -->
</nav>
```

The `data-target=""` explicitly opts out, making that link behave like a normal link.

## Configuration Priority

From lowest to highest priority:

1. Built-in defaults (`swap: "inner"`, etc.)
2. `<meta name="htmlstar:*">` tags
3. `<html data-*>` attributes
4. `<body data-*>` attributes
5. Ancestor `data-*` (nearest wins)
6. Element's own `data-*`

> **Tip:** Set sensible defaults on `<html>` or `<body>`, then override only where needed. This keeps your HTML clean and consistent.
