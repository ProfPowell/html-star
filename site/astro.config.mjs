import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://profpowell.github.io/html-star',
  outDir: './dist',
  trailingSlash: 'always',

  redirects: {
    '/docs/': '/docs/introduction/'
  },

  server: {
    port: 3005,
    host: true,
    allowedHosts: ['html-star.test'],
  },

  vite: {
    resolve: {
      alias: {
        '@components': '/src/components',
        '@layouts': '/src/layouts',
        '@data': '/src/data'
      }
    },
    server: {
      fs: { allow: ['..'] },
      allowedHosts: true
    },
    preview: {
      allowedHosts: true
    },
    plugins: [{
      name: 'serve-public-index',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          // Handle /examples/*/  -> /examples/*/index.html
          if (req.url?.startsWith('/examples/') && req.url?.endsWith('/')) {
            req.url = req.url + 'index.html';
          }
          next();
        });
      }
    }]
  }
});
