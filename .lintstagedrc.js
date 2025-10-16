/* eslint-disable @typescript-eslint/no-require-imports */
const path = require('path')


const buildEslintCommand = (filenames) =>
  `next lint --file ${filenames
    .map((f) => path.relative(process.cwd(), f))
    .join(" --file ")}`;

module.exports = {
  // Type check TypeScript files (with npm)
  "*/.(ts|tsx)": () => "npm run tsc --noEmit",

  // Format files with Prettier
  // "*.{js,jsx,ts,tsx,json,md,prettierrc,css,scss}":
  //   "prettier --write --config .prettierrc",

  // Format files with Prettier
  "*.{js,jsx,ts,tsx,json,md,prettierrc,css,scss}": [
    // "prettier --write --config .prettierrc",
  ],

  // Run ESLint fix
  "*.{js,jsx,ts,tsx}": [buildEslintCommand],
};
