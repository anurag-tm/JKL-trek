const fs = require('node:fs');
const path = require('node:path');
const babel = require('@babel/core');
const esbuild = require('esbuild');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const write = (p, s) => fs.writeFileSync(path.join(root, p), s);
function transpile(source, compact = false) {
  return babel.transformSync(source, {
    babelrc: false, configFile: false, sourceType: 'script', comments: false, compact,
    presets: [[require.resolve('@babel/preset-env'), { targets: { ie: '11' }, modules: false }]]
  }).code;
}
const polyfills = esbuild.buildSync({
  stdin: {
    contents: "require('core-js/stable'); require('regenerator-runtime/runtime'); require('whatwg-fetch'); require('./tools/dom-compat.js');",
    resolveDir: root, sourcefile: 'polyfill-entry.js'
  },
  bundle: true, write: false, format: 'iife', target: 'es2015', minify: true
}).outputFiles[0].text;
write('web/polyfills.js', transpile(polyfills, true));
write('web/route-core.compat.js', transpile(read('web/route-core.js')));
write('web/app.compat.js', transpile(read('web/trail-ui.js') + '\n' + read('web/app.js')));
console.log('Built Android-compatible web scripts.');
