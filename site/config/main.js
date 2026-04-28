export default {
  srcPath: 'cook-src',
  distPath: 'cook-dist',
  startPath: 'index.html',

  buildOnlyPaths: ['layouts', 'includes', 'components'],

  sitemap: {
    url: 'https://profpowell.github.io/html-star',
    excludePaths: [/\/assets/, /^\/404\.html/],
  },

  autoComponents: {
    enabled: true,
    cssOnly: [
      'layout-center', 'layout-grid', 'layout-card', 'layout-cover',
      'layout-stack', 'layout-cluster', 'layout-sidebar',
    ],
  },

  components: {
    path: 'components',
  },

  formats: {
    markdown: true,
    json: true,
    llmsTxt: true,
    llmsFullTxt: true,
  },

  markdown: {
    layout: 'docs',
    layoutPath: 'layouts',
    collections: true,
    markedOptions: { gfm: true },
  },

  excludePaths: [
    /cook-dist\/assets\/vendor/,
  ],
};
