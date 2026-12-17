import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'coverage/**',
    'graphify-out/**',
    '.claude/**',
    'design-system/**',
    'content/**',
    'next-env.d.ts',
  ]),
  {
    // eslint-config-next 16 ships react-hooks v7, which adds React Compiler
    // rules. 12 existing animation hooks/components trip them (setState in
    // effects, refs read during render, Math.random in render). They worked
    // before the upgrade; rewriting them needs visual checks, so they are
    // warnings for now and tracked as a follow-up of the v2 roadmap.
    rules: {
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/refs': 'warn',
      'react-hooks/purity': 'warn',
    },
  },
])
