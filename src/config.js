/**
 * config.js - Configuration loading from multiple sources
 *
 * Loads configuration from:
 * 1. <meta name="htmlstar:*"> tags
 * 2. <script type="htmlstar/config"> JSON blocks
 * 3. <html data-*> and <body data-*> attributes
 */

let cachedConfig = null;

/**
 * Load configuration from a JSON script block
 * @returns {Object|null}
 */
function loadJSONConfig() {
  const script = document.querySelector('script[type="htmlstar/config"]');
  if (!script) return null;

  try {
    return JSON.parse(script.textContent);
  } catch (e) {
    console.error('htmlstar: Invalid JSON config', e);
    return null;
  }
}

/**
 * Load configuration from meta tags
 * @returns {Object}
 */
function loadMetaConfig() {
  const config = {};
  const metas = document.querySelectorAll('meta[name^="htmlstar:"]');

  for (const meta of metas) {
    const name = meta.getAttribute('name').replace('htmlstar:', '');
    const content = meta.getAttribute('content');
    config[name] = content;
  }

  return config;
}

/**
 * Get merged configuration from all sources
 * Results are cached for performance
 *
 * @param {boolean} refresh - Force refresh of cached config
 * @returns {Object}
 */
export function getConfig(refresh = false) {
  if (cachedConfig && !refresh) {
    return cachedConfig;
  }

  const jsonConfig = loadJSONConfig() || {};
  const metaConfig = loadMetaConfig();

  cachedConfig = {
    defaults: {
      ...metaConfig,
      ...(jsonConfig.defaults || {})
    },
    selectors: jsonConfig.selectors || {}
  };

  return cachedConfig;
}

/**
 * Get config value for a specific selector match
 * Used by cascade.js when resolving attributes
 *
 * @param {HTMLElement} el - Element to check
 * @param {string} attr - Attribute name
 * @returns {string|undefined}
 */
export function getConfigForElement(el, attr) {
  const config = getConfig();

  // Check selector-based rules (most specific first)
  for (const [selector, rules] of Object.entries(config.selectors)) {
    if (el.matches(selector)) {
      if (rules[attr] !== undefined) {
        return String(rules[attr]);
      }
    }
  }

  // Check defaults
  if (config.defaults[attr] !== undefined) {
    return String(config.defaults[attr]);
  }

  return undefined;
}

/**
 * Clear cached configuration
 * Useful for testing or dynamic config changes
 */
export function clearConfigCache() {
  cachedConfig = null;
}
