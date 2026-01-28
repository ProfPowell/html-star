## Matrix Parameters

Matrix parameters (sometimes called path parameters) are semicolon-delimited key-value pairs embedded within individual path segments. Tim Berners-Lee proposed them in 1996 as a way to parameterize path segments independently.

### Syntax

```
/path;param=value/segment;other=123;flag/resource
       └─────────┘        └───────────────┘
       parameters for     parameters for
       "path" segment     "segment" segment
```

Each path segment can have its own parameters, scoped to that segment:

```
/users;sort=name/123;fields=email,avatar/posts;limit=10
```

Compare to query strings, which are global to the entire resource:

```
/users/123/posts?sort=name&fields=email,avatar&limit=10
```

### Key Differences from Query Parameters

| Aspect | Matrix Parameters | Query Parameters |
|--------|-------------------|------------------|
| Scope | Per path segment | Entire URI |
| Delimiter | `;` then `=` | `?` then `&`/`=` |
| Caching | Typically cached (part of path) | Often not cached |
| Server support | Rare | Universal |
| Spec status | Never formally standardized | Well-defined in RFC 3986 |

### The Original Vision

Berners-Lee imagined hierarchical parameterization:

```
/documents;version=2/chapter;lang=en/section;format=pdf
```

Each segment describes a different axis of the resource hierarchy. The idea was elegant—you're not asking for "documents with these global filters" but rather "version 2 of documents, then the English chapter, then the PDF-formatted section."

### Real-World Usage

**JAX-RS (Java)** is the only mainstream framework with native support:

```java
@GET
@Path("/cars/{make};year={year}/models/{model}")
public Response getCar(
    @PathParam("make") String make,
    @MatrixParam("year") int year,
    @PathParam("model") String model
) {
    // /cars/toyota;year=2024/models/camry
}
```

**Angular (legacy)** had matrix parameter support in its router:

```typescript
// Navigates to /users;sort=name/123;tab=profile
router.navigate(['/users', {sort: 'name'}, '123', {tab: 'profile'}]);
```

This was actually useful for auxiliary route state that shouldn't trigger full navigation changes.

### Browser and Server Behavior

Here's the problem—most of the web ignores them:

```javascript
// Browser treats the whole thing as opaque path
new URL('/path;a=1/file;b=2').pathname
// → "/path;a=1/file;b=2" (no parsing)

// Express.js sees it as a literal path
app.get('/users;sort=name', ...) // Must match exactly

// Apache/Nginx serve /path;a=1 as a file literally named "path;a=1"
```

You'd need custom middleware to parse them:

```javascript
function parseMatrixParams(segment) {
  const [path, ...params] = segment.split(';');
  const matrix = Object.fromEntries(
    params.map(p => p.split('=').map(decodeURIComponent))
  );
  return { path, matrix };
}

parseMatrixParams('users;sort=name;limit=10')
// → { path: 'users', matrix: { sort: 'name', limit: '10' } }
```

### Are They Useful Today?

**Arguments for:**
- Semantic clarity when parameters truly belong to a path segment
- Better caching semantics (CDNs cache paths more readily than query strings)
- Cleaner hierarchical APIs

**Arguments against:**
- Zero native browser support for parsing
- Most server frameworks ignore them
- Developers don't recognize them (maintenance burden)
- Query parameters solve the same problems with universal tooling
- Never standardized—the 1996 design note isn't an RFC

### Verdict

Matrix parameters are a historical curiosity. The idea was sound—scoped parameterization is conceptually cleaner than global query strings—but the web moved on without them.

**Use them if:** You're in a JAX-RS environment and want segment-scoped semantics, or you're building a system where hierarchical parameterization genuinely simplifies your API design and you control both client and server.

**Avoid them if:** You need broad compatibility, are building public APIs, or don't want to explain semicolons in URLs to every developer who touches the codebase.

Query parameters won. Sometimes the "worse" solution with universal adoption beats the elegant solution nobody implements.

# Discussion about Matrix Parameters Benefits

## Matrix Parameters vs Query Strings

### 1. Segment-Scoped Parameters

**Query String** — All params are global, ambiguity about what they apply to:
```
/users/42/posts?sort=date&limit=10&fields=title,body
```
Does `sort` apply to users or posts? Does `fields` filter the user or the posts?

**Matrix Parameters** — Scope is explicit per segment:
```
/users;fields=name,avatar/42/posts;sort=date;limit=10;fields=title,body
```
Clear: `fields=name,avatar` shapes the user, `sort=date` and `fields=title,body` apply to posts.

---

### 2. Caching Behavior

**Query String** — Many caches treat `?` as "don't cache" or cache the whole URL as one key:
```
/products?category=electronics&page=1
/products?page=1&category=electronics  ← Different cache key (param order)
```

**Matrix Parameters** — Part of the path, so standard path-based caching works:
```
/products;category=electronics/page;n=1
```
CDNs and proxies cache path segments naturally. Order within segment typically normalized.

---

### 3. Hierarchical Filtering

**Query String** — Flat namespace, needs naming conventions:
```
/org/acme/team/engineering/members?org_status=active&team_role=lead&member_sort=name
```
Prefixes (`org_`, `team_`, `member_`) are just convention—nothing enforces scope.

**Matrix Parameters** — Hierarchy matches URL structure:
```
/org;status=active/acme/team;role=lead/engineering/members;sort=name
```
Each filter lives at its logical level. Middleware can act on segments independently.

---

### 4. Composable Routing

**Query String** — Router sees one blob, must parse everything:
```
/api/v2/users/123/orders?user_expand=profile&order_status=shipped&order_sort=date
```

**Matrix Parameters** — Each route handler gets relevant params:
```
/api/v2/users;expand=profile/123/orders;status=shipped;sort=date
```
The `/users` handler processes `expand=profile`, the `/orders` handler processes `status` and `sort`—no coordination needed.

---

### 5. Optional Resource Variants

**Query String** — Variant info mixed with filters:
```
/images/photo.jpg?width=200&format=webp&quality=80
```

**Matrix Parameters** — Cleaner for resource variants (some CDNs support this):
```
/images/photo;width=200;format=webp;quality=80.jpg
```
The resource identity (`photo.jpg`) stays intact; transformations are parameters on the segment.

---

### When Query Strings Win

| Scenario | Prefer |
|----------|--------|
| Search/filter forms | Query strings (HTML forms use `?`) |
| Analytics/tracking params | Query strings (standard tooling) |
| API consumed by third parties | Query strings (universal support) |
| Bookmark-sharing | Query strings (users understand them) |
| Single flat resource | Query strings (simpler) |

---

### Summary

| Aspect | Query Strings | Matrix Parameters |
|--------|---------------|-------------------|
| Scope | Global to URL | Per path segment |
| Caching | Often bypassed | Path-based, cacheable |
| Tooling | Universal | Limited (JAX-RS, custom) |
| Composability | Manual parsing | Natural with hierarchy |
| Browser support | Native (`URLSearchParams`) | Manual parsing required |

**Verdict**: Matrix params are elegant for hierarchical APIs where segment-scoped parameters make semantic sense. Query strings remain the pragmatic default due to universal tooling support.