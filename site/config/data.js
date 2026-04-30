import navigation from '../cook-src/data/navigation.json' with { type: 'json' };

const examples = [
  {
    slug: 'crm',
    title: 'CRM Dashboard',
    description: 'Customer pipeline with filtering, deals, and contact details.',
    tags: ['data-cache="swr:5m"', 'data-prefetch', 'data-persist', 'data-poll', 'Vanilla Breeze'],
  },
  {
    slug: 'shop',
    title: 'Product Catalog',
    description: 'E-commerce store with sort, pagination, and quick view.',
    tags: ['data-oob', 'data-prefetch', 'data-trigger="visible"', 'data-instant', 'Vanilla Breeze'],
  },
  {
    slug: 'project-board',
    title: 'Project Board',
    description: 'Kanban board with task editing and team views.',
    tags: ['data-poll="30s"', 'data-persist', 'data-cache', 'data-method', 'Vanilla Breeze'],
  },
  {
    slug: 'dashboard',
    title: 'Admin Dashboard',
    description: 'Stats, activity, and CRUD modals.',
    tags: ['data-sse', 'dialog', 'data-confirm', 'Vanilla Breeze'],
  },
  {
    slug: 'spa-nav',
    title: 'SPA Navigation',
    description: 'Cascading nav with view transitions.',
    tags: ['data-target', 'data-push', 'View Transitions'],
  },
  {
    slug: 'forms',
    title: 'Forms',
    description: 'Validation and submission patterns.',
    tags: ['data-persist', 'data-disable', 'AJAX submit'],
  },
  {
    slug: 'live-search',
    title: 'Live Search',
    description: 'Debounced search with cached results.',
    tags: ['data-trigger="input"', 'data-include', 'Debounce'],
  },
  {
    slug: 'infinite-scroll',
    title: 'Infinite Scroll',
    description: 'Append-on-intersection pattern.',
    tags: ['data-trigger="visible"', 'data-swap', 'data-select'],
  },
];

const escapeAttr = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

for (const ex of examples) {
  ex.tagsHtml = ex.tags.map((t) => `<li>${escapeAttr(t)}</li>`).join('');
}

export default {
  site: {
    title: 'html★ (html-star)',
    description: 'A platform-native hypermedia framework for modern browsers',
    url: 'https://profpowell.github.io/html-star',
  },
  version: 'v0.5.0',
  githubUrl: 'https://github.com/ProfPowell/html-star',
  npmUrl: 'https://www.npmjs.com/package/html-star',
  navigation,
  examples,
};
