import {withoutSymphonyKey} from '../src/utils/symphonyTitle.mjs';
import fs from 'node:fs';
import path from 'node:path';
const catalog=JSON.parse(fs.readFileSync('src/data/shareCatalog.json','utf8'));
const shell=fs.readFileSync('dist/index.html','utf8');
const escapeHtml=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for(const item of catalog){
 const title=item.name+' — '+withoutSymphonyKey(item.work);
 const description='Listen to '+withoutSymphonyKey(item.work)+' by '+item.name+' ('+item.dates+'). Forgotten orchestral music 1850–1950.';
 const image=new URL(item.image,'https://martinrobertwalsh.github.io').href;
 let html=shell.replace(/<title>[\s\S]*?<\/title>/,'<title>'+escapeHtml(title)+'</title>');
 html=html.replace(/<meta\b[^>]*(?:property=["']og:[^"']+["']|name=["'](?:twitter:[^"']+|description)["'])[^>]*>/gi,'').replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi,'');
 const tags=[['property','og:title',title],['property','og:description',description],['property','og:type','article'],['property','og:url',item.url],['property','og:image',image],['property','og:image:alt',item.name],['property','og:site_name','Forgotten Composers'],['name','description',description],['name','twitter:card','summary'],['name','twitter:title',title],['name','twitter:description',description],['name','twitter:image',image]].map(([attr,key,value])=>'<meta '+attr+'="'+key+'" content="'+escapeHtml(value)+'">').join('\n');
 html=html.replace('</head>',tags+'\n<link rel="canonical" href="'+item.url+'">\n</head>');
 const dir=path.join('dist','share',item.collection,item.id);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html);
}
console.log('Rendered '+catalog.length+' direct composer pages without redirects');
