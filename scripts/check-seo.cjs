const fs=require('fs');const assert=require('node:assert/strict');
for(const lang of ['es','en','pt']){
 const html=fs.readFileSync(`build/${lang==='es'?'':lang+'/'}index.html`,'utf8');
 const canonical='https://eticpro.com'+(lang==='es'?'/':'/'+lang);
 assert.equal((html.match(/<h1\b/g)||[]).length,1,lang+' must have one h1');
 assert(html.includes(`<html lang="${lang}"`));
 assert(html.includes(`rel="canonical" href="${canonical}"`));
 assert.equal((html.match(/rel="canonical"/g)||[]).length,1);
 for(const l of ['es','en','pt','x-default']) assert(html.includes(`hreflang="${l}"`));
 const schema=JSON.parse(html.match(/id="structured-data">(.*?)<\/script>/s)[1]);
 assert(schema['@graph'].some(x=>x['@type']==='WebPage'&&x.url===canonical));
 assert(!schema['@graph'].some(x=>x.offers));
 assert(html.includes('<video'));assert(html.includes('56977657352'));
 if(lang==='es'){assert(html.includes('Cuando tengas que responder'));assert(html.includes('diligencia'));}
}
console.log('SEO checks passed: static content, languages, canonical URLs, alternate links, structured data and media.');
