---
title: Persistence
description: Save and restore form input values automatically
section: Features
order: 12
prevNextHtml: >-
  <nav class="prev-next-nav" aria-label="Page navigation"
  data-select="#content">
    <layout-grid data-layout-columns="2" data-layout-gap="m">
      <a href="/docs/transitions/" class="nav-link nav-link-prev">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Previous</span>
          <span class="nav-title">View Transitions</span>
        </layout-stack>
      </a>
      <a href="/docs/sse/" class="nav-link nav-link-next">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Next</span>
          <span class="nav-title">SSE &amp; Polling</span>
        </layout-stack>
      </a>
    </layout-grid>
  </nav>
---

Automatically save and restore form input values using localStorage or sessionStorage.

## Basic Usage

Add `data-persist` to any input to save its value:

```html
<input type="text"
       name="draft-title"
       data-persist="article-title">
```

The value is automatically:

- Restored when the page loads
- Saved on every input change

## Storage Scope

By default, values are saved to `localStorage` (persists across sessions). Use `data-persist-scope` for session-only storage:

```html
<!-- Persists across browser sessions -->
<input data-persist="username">

<!-- Cleared when browser closes -->
<input data-persist="temp-search"
       data-persist-scope="session">
```

## Form Draft Example

Save an entire form as a draft:

```html
<form action="/posts" method="post">
  <input name="title"
         data-persist="post-draft-title"
         placeholder="Title">

  <textarea name="body"
            data-persist="post-draft-body"
            placeholder="Write your post..."></textarea>

  <button type="submit">Publish</button>
  <button type="reset">Clear Draft</button>
</form>
```

> **Form Reset:** When a form is reset, html★ automatically clears the persisted values for all inputs in that form.

## Supported Input Types

| Input Type | What's Saved |
|:---|:---|
| text, email, tel, url, etc. | value |
| textarea | value |
| checkbox | checked state |
| radio | selected value |
| select | selected value |

## Storage Keys

Values are stored with a `htmlstar:` prefix to avoid conflicts:

```html
<input data-persist="my-key">
<!-- Stored as: localStorage["htmlstar:my-key"] -->
```

## JavaScript API

Clear persisted values programmatically:

```javascript
// Clear a specific element's persisted value
htmlstar.clearPersisted(document.querySelector('[data-persist="draft"]'));

// Clear all values with a prefix
htmlstar.clearPersistedByPrefix('post-draft');

// Clear all (session storage)
htmlstar.clearPersistedByPrefix('', 'session');
```

## User Preferences Example

```html
<!-- Theme preference -->
<select data-persist="theme-preference"
        onchange="applyTheme(this.value)">
  <option value="light">Light</option>
  <option value="dark">Dark</option>
  <option value="system">System</option>
</select>

<!-- Sidebar collapsed state -->
<input type="checkbox"
       data-persist="sidebar-collapsed"
       onchange="toggleSidebar(this.checked)">
```

> **Privacy Consideration:** Don't persist sensitive data like passwords or personal information. Use session storage for sensitive drafts that should be cleared when the browser closes.
