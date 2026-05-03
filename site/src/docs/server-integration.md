---
title: Server Integration
description: Working with server-side frameworks
section: Reference
order: 17
prevNextHtml: >-
  <nav class="prev-next-nav" aria-label="Page navigation"
  data-select="#content">
    <layout-grid data-layout-columns="2" data-layout-gap="m">
      <a href="/docs/css/" class="nav-link nav-link-prev">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Previous</span>
          <span class="nav-title">CSS Integration</span>
        </layout-stack>
      </a>
      <a href="/docs/content-negotiation/" class="nav-link nav-link-next">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Next</span>
          <span class="nav-title">Content Negotiation</span>
        </layout-stack>
      </a>
    </layout-grid>
  </nav>
---

html★ works with any server that returns HTML. No special setup required for basic usage.

## Request Headers

Every html★ request includes the `X-Requested-With: htmlstar` header. This lets the server detect html★ requests and respond accordingly — for example, returning a fragment instead of a full page, or applying the POST-redirect-GET pattern via response headers.

### data-send-headers Attribute

Add `data-send-headers` to opt in to sending target and select information to the server. This is useful for server-side fragment rendering, where the server can tailor its response based on which element will receive the content:

```html
<nav data-target="#main" data-select="#content" data-send-headers data-push>
  <a href="/users">Users</a>
</nav>
```

With `data-send-headers`, the server receives the CSS selectors for both the target element and the selected fragment, enabling it to render only the relevant portion of the page.

| Header | Value | Description |
|:---|:---|:---|
| `X-Requested-With` | `htmlstar` | Always sent on every html★ request |
| `X-HTMLStar-Target` | CSS selector | Sent when `data-send-headers` is present; identifies the target element |
| `X-HTMLStar-Select` | CSS selector | Sent when `data-send-headers` is present and `data-select` is set |

## Response Headers

html★ recognizes special response headers that allow the server to control client-side behavior. These headers are checked after every successful fetch and take effect before the normal content swap.

| Header | Value | Effect | Use Case |
|:---|:---|:---|:---|
| `X-HTMLStar-Redirect` | URL | Client-side navigation to the given URL | POST-redirect-GET pattern, login flows |
| `X-HTMLStar-Refresh` | `true` | Full page reload | Session expiry, major state changes |
| `X-HTMLStar-Retarget` | CSS selector | Override which element receives the swapped content | Show errors in a toast, redirect response to a different panel |

### X-HTMLStar-Redirect

The server can trigger a client-side navigation by setting `X-HTMLStar-Redirect` to a URL. html★ will navigate the browser to that URL instead of swapping the response body. This is the html★ equivalent of an HTTP redirect, but it happens on the client side, preserving SPA-like behavior.

```javascript
app.post('/api/login', (req, res) => {
  // On success, redirect client-side
  res.set('X-HTMLStar-Redirect', '/dashboard');
  res.send('<p>Redirecting...</p>');
});
```

```javascript
// Graceful fallback for non-html★ requests
app.post('/contact', (req, res) => {
  saveContact(req.body);

  if (req.get('X-Requested-With') === 'htmlstar') {
    res.set('X-HTMLStar-Redirect', '/contact/success');
    return res.send('');
  }

  res.redirect('/contact/success');
});
```

### X-HTMLStar-Refresh

The server can force a full page reload by setting `X-HTMLStar-Refresh` to `true`. This is useful when a server-side state change (like updating session settings or deploying a new version) means the current page is stale and should be reloaded entirely.

```javascript
app.post('/api/settings', (req, res) => {
  // Force full page reload after settings change
  res.set('X-HTMLStar-Refresh', 'true');
  res.send('');
});
```

### X-HTMLStar-Retarget

The server can dynamically change which element receives the swapped content by setting `X-HTMLStar-Retarget` to a CSS selector. html★ will look up that selector on the page and swap the response into the matched element instead of the original target. If the selector does not match any element, the original target is used as a fallback.

```javascript
app.get('/api/notifications', (req, res) => {
  // Retarget response to a different element
  res.set('X-HTMLStar-Retarget', '#notification-panel');
  res.send('<div>3 new messages</div>');
});
```

```javascript
// Show validation errors in a toast instead of main content
app.post('/settings', (req, res) => {
  const errors = validate(req.body);

  if (errors.length > 0) {
    if (req.get('X-Requested-With') === 'htmlstar') {
      res.set('X-HTMLStar-Retarget', '#toast');
      return res.send(`<div class="error">${errors.join(', ')}</div>`);
    }
  }

  // Normal processing...
});
```

## Framework Examples

### Express.js

```javascript
const express = require('express');
const app = express();

// Middleware to check for html★ requests
function isHtmlStar(req) {
  return req.get('X-Requested-With') === 'htmlstar';
}

app.get('/users', (req, res) => {
  const users = getUsers();

  // Simplest approach: always return full page
  res.render('users', { users, layout: 'main' });
});

// Or, with fragment optimization:
app.get('/dashboard', (req, res) => {
  const data = getDashboardData();

  if (isHtmlStar(req)) {
    res.set('Vary', 'X-Requested-With');
    return res.render('dashboard', { data, layout: false });
  }

  res.render('dashboard', { data, layout: 'main' });
});
```

### Ruby on Rails

```ruby
class UsersController < ApplicationController
  def index
    @users = User.all

    if request.headers['X-Requested-With'] == 'htmlstar'
      response.headers['Vary'] = 'X-Requested-With'
      render layout: false
    end
  end
end
```

### Django

```python
from django.shortcuts import render

def users(request):
    users = User.objects.all()

    if request.headers.get('X-Requested-With') == 'htmlstar':
        response = render(request, 'users_fragment.html', {'users': users})
        response['Vary'] = 'X-Requested-With'
        return response

    return render(request, 'users.html', {'users': users})
```

### Laravel

```php
public function index(Request $request)
{
    $users = User::all();

    if ($request->header('X-Requested-With') === 'htmlstar') {
        return response()
            ->view('users.fragment', compact('users'))
            ->header('Vary', 'X-Requested-With');
    }

    return view('users.index', compact('users'));
}
```

### Go

```go
func usersHandler(w http.ResponseWriter, r *http.Request) {
    users := getUsers()

    if r.Header.Get("X-Requested-With") == "htmlstar" {
        w.Header().Set("Vary", "X-Requested-With")
        renderFragment(w, "users", users)
        return
    }

    renderFull(w, "users", users)
}
```

## Summary

| Approach | Server Changes | Caching | Best For |
|:---|:---|:---|:---|
| **Full Pages** | None | Simple | Most projects, static sites |
| **Server Fragments** | Required | Needs Vary header | Large pages, bandwidth optimization |

> **Recommendation:** Start with full pages (Pattern A). It's simpler, more robust, and handles progressive enhancement automatically. Only add server-side fragment detection if you have a specific performance need.

For more advanced server patterns, see the [Content Negotiation](/docs/content-negotiation/), [Fragment Rendering](/docs/fragment-rendering/), and [Component Registry](/docs/component-registry/) guides.
