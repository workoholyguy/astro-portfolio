module.exports = {
  '*.{js,jsx,ts,tsx,mjs,astro}': ['eslint --fix', 'eslint'],
  '**/*.ts?(x)': () => 'npm run build-types',
  '*.{json,md,css}': ['prettier --write'],
};
