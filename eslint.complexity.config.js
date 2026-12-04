import baseConfig from './eslint.config.js'

// Extends the flat base config with structural complexity rules, promoted to
// errors. Run via `npm run complexity`.
export default [
  ...baseConfig,
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      complexity: ['error', 10],
      'max-depth': ['error', 4],
      'max-lines-per-function': [
        'error',
        { max: 50, skipBlankLines: true, skipComments: true },
      ],
      'max-nested-callbacks': ['error', 3],
      'max-params': ['error', 4],
    },
  },
]
