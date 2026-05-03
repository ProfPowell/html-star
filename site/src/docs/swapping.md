---
title: Content Swapping
description: Control how content is replaced with swap strategies
section: Features
order: 8
prevNextHtml: >-
  <nav class="prev-next-nav" aria-label="Page navigation"
  data-select="#content">
    <layout-grid data-layout-columns="2" data-layout-gap="m">
      <a href="/docs/islands/" class="nav-link nav-link-prev">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Previous</span>
          <span class="nav-title">Islands Architecture</span>
        </layout-stack>
      </a>
      <a href="/docs/triggers/" class="nav-link nav-link-next">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Next</span>
          <span class="nav-title">Triggers</span>
        </layout-stack>
      </a>
    </layout-grid>
  </nav>
---

Control how fetched content replaces existing content with swap strategies.

## Swap Strategies

Use `data-swap` to control how content is inserted:

| Strategy | Description | Use Case |
|:---|:---|:---|
| `inner` | Replace innerHTML (default) | Most page content |
| `outer` | Replace entire element | Updating a component |
| `prepend` | Insert at beginning | New notifications |
| `append` | Insert at end | Infinite scroll |
| `before` | Insert before element | Add row above |
| `after` | Insert after element | Add row below |
| `delete` | Remove element | Delete item from list |
| `none` | Don't swap | Fire-and-forget requests |

## Examples

### Inner (Default)

```html
<a href="/page" data-target="#content">Load</a>
<div id="content">Old content replaced</div>
```

### Append (Infinite Scroll)

```html
<ul id="feed">
  <li>Post 1</li>
  <li>Post 2</li>
</ul>
<button data-href="/posts?page=2"
        data-target="#feed"
        data-swap="append">
  Load More
</button>
```

### Prepend (Notifications)

```html
<ul id="notifications" data-sse="/events" data-swap="prepend">
  <!-- New items appear at top -->
</ul>
```

### Delete

```html
<tr id="user-123">
  <td>John Doe</td>
  <td>
    <button data-href="/users/123"
            data-method="delete"
            data-target="#user-123"
            data-swap="delete">
      Remove
    </button>
  </td>
</tr>
```

## Fragment Selection

Use `data-select` to extract a portion of the response:

```html
<a href="/full-page"
   data-target="#sidebar"
   data-select="#sidebar-content">
  Load Sidebar
</a>
```

This fetches `/full-page` but only inserts the `#sidebar-content` element from the response.

## Target Options

### CSS Selector

```text
data-target="#main"
data-target=".content-area"
data-target="[data-content]"
```

### Self

```html
<div data-href="/api/status"
     data-target="self"
     data-trigger="load">
  Loading...
</div>
```

## Out-of-Band Swaps

Update multiple elements from a single response using `data-oob`:

```html
<!-- In your response HTML -->
<div id="notification-count" data-oob data-swap="outer">
  <span class="badge">5</span>
</div>

<div id="main-content">
  Main response content here
</div>
```

Elements with `data-oob` are swapped into matching elements by ID, regardless of the main target.

> **Cascade Reminder:** `data-swap` inherits from ancestors. Set a default on a container, override only where needed.
