const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  { ignores: ['node_modules/**', 'wizgame-main/**', '.vercel/**'] },
  js.configs.recommended,
  {
    files: ['api/**/*.js', 'scripts/**/*.js', 'tests/**/*.js', '*.config.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: { ...globals.node, ...globals.jest },
    },
    rules: {
      'no-unused-vars': ['warn', { args: 'none', caughtErrors: 'none' }],
    },
  },
  {
    files: ['app.js'],
    languageOptions: {
      sourceType: 'script',
      globals: { ...globals.browser },
    },
    rules: {
      // functions in app.js are called from inline handlers in index.html
      'no-unused-vars': 'off',
      'no-redeclare': ['error', { builtinGlobals: false }],
    },
  },
  {
    rules: {
      'no-empty': ['warn', { allowEmptyCatch: true }],
      'no-useless-escape': 'off',
    },
  },
];
