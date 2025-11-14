// postcss.config.js - FINAL VERSION

import tailwindcssPostcss from '@tailwindcss/postcss';
import autoprefixer from 'autoprefixer';

export default {
  plugins: [
    // Use the specific plugin imported above
    tailwindcssPostcss,
    autoprefixer
  ]
};