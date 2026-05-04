import { Renderer } from 'marked';

const codeBlockRenderer = new Renderer();
codeBlockRenderer.code = function ({ text, lang }) {
  const language = (lang || '').trim().split(/\s+/)[0] || 'plaintext';
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return `<code-block language="${language}">${escaped}</code-block>\n`;
};

export default {
  srcPath: 'src',
  distPath: 'dist',
  startPath: 'index.html',

  buildOnlyPaths: ['layouts', 'includes', 'components'],

  sitemap: {
    url: 'https://profpowell.github.io/html-star',
    excludePaths: [
      /\/assets/,
      /^\/404\.html/,
      // Cook fragment outputs and per-page .json/.md mirrors are not
      // pages users navigate to.
      /\/_fragment\.html$/,
      /^\/api\//,
      /^\/md\//,
      // Example apps' internal HTML (api responses, page partials, modal
      // fragments, demo iframes) are reached through their app shell, not
      // directly.
      /\/examples\/[^/]+\/(api|pages|modals|demos)\//,
      /\/examples\/[^/]+\/app\.html$/,
    ],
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
    markedOptions: { gfm: true, renderer: codeBlockRenderer },
  },

  excludePaths: [
    /dist\/assets\/vendor/,
    // Example apps (api responses, modal/page fragments) are HTML fragments,
    // not full documents -- skip cook's HTML processing for them. The wrapper
    // pages (examples/<slug>/index.html, generated from <slug>.html) are
    // unaffected since they live one directory up.
    /dist\/examples\/[^/]+\/(api|pages|modals|demos)\//,
    /dist\/examples\/[^/]+\/app\.html$/,
  ],
};
