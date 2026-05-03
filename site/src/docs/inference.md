---
title: URL & Method Inference
description: html-star infers URLs and methods from standard HTML
section: Core Concepts
order: 6
prevNextHtml: >-
  <nav class="prev-next-nav" aria-label="Page navigation"
  data-select="#content">
    <layout-grid data-layout-columns="2" data-layout-gap="m">
      <a href="/docs/cascade/" class="nav-link nav-link-prev">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Previous</span>
          <span class="nav-title">Attribute Cascade</span>
        </layout-stack>
      </a>
      <a href="/docs/islands/" class="nav-link nav-link-next">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Next</span>
          <span class="nav-title">Islands Architecture</span>
        </layout-stack>
      </a>
    </layout-grid>
  </nav>
---

html★ intelligently infers request URLs and methods from standard HTML attributes.

## URL Inference

html★ gets the request URL from standard HTML attributes:

| Element | URL Source | Example |
|:---|:---|:---|
| `<a>` | `href` | `<a href="/users">` |
| `<form>` | `action` | `<form action="/submit">` |
| `<button>` in form | `formaction` | `<button formaction="/save">` |
| Any element | `data-href` | `<div data-href="/api/data">` |

Priority: `data-href` > `href` > `action` > `formaction`

## Method Inference

The HTTP method is inferred similarly:

| Element | Method Source | Default |
|:---|:---|:---|
| `<a>` | (implicit) | GET |
| `<form>` | `method` | GET |
| `<button>` in form | `formmethod` | Form's method |
| Any element | `data-method` | GET |

## Examples

### Links (GET by default)

```html
<!-- Uses href, method is GET -->
<a href="/users" data-target="#main">View Users</a>
```

### Forms

```html
<!-- Uses action and method -->
<form action="/users" method="post" data-target="#result">
  <input name="email" type="email">
  <button>Submit</button>
</form>
```

### Custom Methods

```html
<!-- DELETE request -->
<button data-href="/users/123"
        data-method="delete"
        data-target="#user-row"
        data-swap="delete">
  Delete User
</button>
```

### Non-Link Elements

```html
<!-- Any element can make requests -->
<div data-href="/api/status"
     data-trigger="load"
     data-target="self">
  Loading status...
</div>
```

## Skip Rules

html★ automatically skips certain elements:

| Condition | Example | Reason |
|:---|:---|:---|
| External URL | `href="https://other.com"` | Different origin |
| Anchor link | `href="#section"` | In-page navigation |
| Download | `<a download>` | File download |
| New window | `target="_blank"` | Opens new window |
| Opt-out | `data-target=""` | Explicitly disabled |

> **Why Inference?** By using standard HTML attributes, your markup stays clean and valid. Links work without JavaScript, and html★ enhances them when available. No need for redundant `data-url` attributes when `href` already exists!
