export default {
  input: 'index.js',
  output: {
    dir: 'dist-rolldown',
    format: 'esm',
  },
  plugins: [
    {
      name: 'rolldown-generate-bundle',
      generateBundle(_options, bundle) {
        console.log(bundle['index.js']);
        bundle['index.js'].fileName = 'index-renamed.js';
      },
    },
  ],
};
