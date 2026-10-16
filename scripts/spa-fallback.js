/* Generate crawlable, locale-specific HTML after the CRA build. */
const fs = require('fs');
const path = require('path');
const babel = require('@babel/core');
const root = path.resolve(__dirname, '..');
const buildDir = path.join(root, 'build');
const manifest = JSON.parse(fs.readFileSync(path.join(buildDir, 'asset-manifest.json')));
const oldJS = require.extensions['.js'];
require.extensions['.jsx'] = oldJS;
for (const ext of ['.css', '.woff', '.woff2']) require.extensions[ext] = mod => { mod.exports = ''; };
for (const ext of ['.png', '.jpg', '.jpeg', '.svg', '.gif', '.ico']) {
  require.extensions[ext] = (mod, filename) => {
    const name = path.basename(filename, path.extname(filename));
    const key = Object.keys(manifest.files).find(k => k.startsWith('static/media/') && path.basename(k).startsWith(name + '.'));
    if (!key) { const mime={'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.svg':'image/svg+xml','.ico':'image/x-icon'}[path.extname(filename)]; mod.exports='data:'+mime+';base64,'+fs.readFileSync(filename).toString('base64');return; }
    mod.exports = manifest.files[key];
  };
}
require.extensions['.js'] = (mod, filename) => {
  if (!filename.startsWith(path.join(root, 'src') + path.sep)) return oldJS(mod, filename);
  const result = babel.transformFileSync(filename, {babelrc:false,configFile:false,presets:[['@babel/preset-env',{targets:{node:'current'}}],['@babel/preset-react',{runtime:'automatic'}]]});
  mod._compile(result.code, filename);
};
require.extensions['.jsx'] = require.extensions['.js'];
const React = require('react');
const {renderToString} = require('react-dom/server');
const {StaticRouter} = require('react-router-dom/server');
const App = require('../src/App').default;
const i18n = require('../src/i18n').default;
const seo = require('../src/seo');
const original = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf8');
const esc = value => value.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
(async () => {
  for (const lang of seo.SUPPORTED_LANGS) {
    await i18n.changeLanguage(lang);
    const data = seo.getSeo(lang), url = seo.urlForLang(lang);
    const body = renderToString(React.createElement(StaticRouter, {location:seo.pathForLang(lang)}, React.createElement(App)));
    let html = original.replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
      .replace(/<title>.*?<\/title>/, `<title>${esc(data.title)}</title>`)
      .replace(/<div id="root"><\/div>/, () => `<div id="root">${body}</div>`);
    function meta(attr,key,value) {
      const pattern = new RegExp(`<meta ${attr}="${key}"[^>]*>`);
      const tag = `<meta ${attr}="${key}" content="${esc(value)}"/>`;
      html = pattern.test(html) ? html.replace(pattern, () => tag) : html.replace('</head>', tag+'</head>');
    }
    meta('name','description',data.description);
    for (const [key,val] of Object.entries({'og:title':data.title,'og:description':data.description,'og:url':url,'og:locale':data.locale,'og:image':seo.OG_IMAGE})) meta('property',key,val);
    for (const [key,val] of Object.entries({'twitter:title':data.title,'twitter:description':data.description,'twitter:image':seo.OG_IMAGE})) meta('name',key,val);
    html=html.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}"/>`);
    html=html.replace(/<meta property="og:locale:alternate"[^>]*>/g,'');
    html=html.replace(/<script type="application\/ld\+json" id="structured-data">.*?<\/script>/s, () => `<script type="application/ld+json" id="structured-data">${JSON.stringify(seo.buildStructuredData(lang,url)).replace(/</g,'\\u003c')}</script>`);
    const dir=lang==='es'?buildDir:path.join(buildDir,lang);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html);
    if(lang!=='es')fs.writeFileSync(path.join(buildDir,lang+'.html'),html);
  }
  const links=seo.hreflangLinks().map(x=>`<xhtml:link rel="alternate" hreflang="${x.hreflang}" href="${x.href}"/>`).join('');
  const urls=seo.SUPPORTED_LANGS.map(lang=>`<url><loc>${seo.urlForLang(lang)}</loc>${links}</url>`).join('');
  const sitemap=`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`;
  fs.writeFileSync(path.join(buildDir,'sitemap.xml'),sitemap);
  console.log('SEO: rendered Spanish, English and Portuguese HTML, metadata, structured data and sitemap.');
})().catch(err=>{console.error(err);process.exit(1)});
