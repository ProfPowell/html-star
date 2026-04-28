import navigation from '../cook-src/data/navigation.json' with { type: 'json' };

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
  examples: [
    { slug: 'crm', title: 'CRM Dashboard', description: 'Customer pipeline with filtering, deals, and contact details.' },
    { slug: 'shop', title: 'Product Catalog', description: 'E-commerce store with sort, pagination, and quick view.' },
    { slug: 'project-board', title: 'Project Board', description: 'Kanban board with task editing and team views.' },
    { slug: 'dashboard', title: 'Admin Dashboard', description: 'Stats, activity, and CRUD modals.' },
    { slug: 'spa-nav', title: 'SPA Navigation', description: 'Cascading nav with view transitions.' },
    { slug: 'forms', title: 'Forms', description: 'Validation and submission patterns.' },
    { slug: 'live-search', title: 'Live Search', description: 'Debounced search with cached results.' },
    { slug: 'infinite-scroll', title: 'Infinite Scroll', description: 'Append-on-intersection pattern.' },
  ],
};
