const fs = require('node:fs');
const path = require('node:path');
const settings = require('../src/config/seo.json');
const root = path.resolve(__dirname, '..');
const build = path.join(root, 'build');
const original = fs.readFileSync(path.join(build, 'index.html'), 'utf8');
const escape = value => String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const meta = (attribute,key,value) => `<meta ${attribute}="${key}" content="${escape(value)}">`;
function htmlFor(route,page) {
  const url = settings.origin + route;
  const image = settings.origin + settings.image;
  const title = page.socialTitle || page.title;
  const tags = [
    `<title>${escape(page.title)}</title>`,
    meta('name','description',page.description),meta('name','robots',page.noindex?'noindex, follow':'index, follow'),meta('name','author','Miguel Caparas'),
    `<link rel="canonical" href="${escape(url)}">`,
    ...Object.entries({type:'website',site_name:'Miguel Caparas',title,description:page.description,url,image,'image:width':'1200','image:height':'630','image:alt':'Miguel Caparas — I make IT work.','image:type':'image/png'}).map(([k,v])=>meta('property',`og:${k}`,v)),
    ...Object.entries({card:'summary_large_image',title,description:page.description,image,'image:alt':'Miguel Caparas — I make IT work.'}).map(([k,v])=>meta('name',`twitter:${k}`,v))
  ];
  if(route==='/') tags.push('<script type="application/ld+json" data-portfolio-profile>'+JSON.stringify({'@context':'https://schema.org','@type':'ProfilePage','url':url,'mainEntity':{'@type':'Person','name':'Miguel Caparas','url':url,'jobTitle':'IT Manager','sameAs':['https://www.linkedin.com/in/juan-miguel-caparas-183210243/']}}).replace(/</g,'\\u003c')+'</script>');
  return original.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i,'').replace(/<meta\b[^>]*\bname=["']?(?:description|robots|author|twitter:[\w:-]+)["']?(?=[\s/>])[^>]*>/gi,'').replace(/<meta\b[^>]*\bproperty=["']?og:[\w:-]+["']?(?=[\s/>])[^>]*>/gi,'').replace(/<link\b[^>]*\brel=["']?canonical["']?(?=[\s/>])[^>]*>/gi,'').replace(/<\/head>/i, tags.join('\n')+'\n</head>');
}
for(const [route,page] of Object.entries(settings.pages)) {
  const target = route==='/'?path.join(build,'index.html'):path.join(build,'seo-pages',route.slice(1)+'.html');
  fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,htmlFor(route,page));
}
fs.writeFileSync(path.join(build,'404.html'),htmlFor('/404',{title:'Page not found | Miguel Caparas',description:'This page does not exist.',noindex:true}));
const urls=Object.entries(settings.pages).filter(([,page])=>!page.noindex).map(([route])=>`  <url><loc>${escape(settings.origin+route)}</loc></url>`);
fs.writeFileSync(path.join(build,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.join('\n')+'\n</urlset>\n');
console.log(`Generated SEO metadata for ${Object.keys(settings.pages).length} routes, sitemap and 404 shell.`);
