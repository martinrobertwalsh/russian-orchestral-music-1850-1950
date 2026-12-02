import fs from 'node:fs';
import path from 'node:path';
import {transformSync} from 'esbuild';
function declaration(source,name){
 const start=source.indexOf('const '+name);if(start<0)throw Error('Missing '+name);
 const equals=source.indexOf('=',start);let depth=0,quote='',escape=false;
 for(let i=equals+1;i<source.length;i++){const c=source[i];if(quote){if(escape){escape=false;continue;}if(c==='\\'){escape=true;continue;}if(c===quote)quote='';continue;}if(c==='"'||c==="'"||c==='\x60'){quote=c;continue;}if('([{'.includes(c))depth++;if(')]}'.includes(c))depth--;if(c===';'&&depth===0)return source.slice(start,i+1);}
 throw Error('Unterminated '+name);
}
const repository=JSON.parse(fs.readFileSync('package.json','utf8')).shareRepository;
const base='/'+repository+'/';const origin='https://martinrobertwalsh.github.io';
const catalog=[];
for(const [file,name,collection] of [['ArchiveTab','ARCHIVE_ARTICLES','archive'],['ToFollowTab','TO_FOLLOW_ARTICLES','to-follow']]){
 const source=fs.readFileSync('src/components/'+file+'.tsx','utf8');
 const prefix=source.includes('const ALL_TO_FOLLOW_ARTICLES')?declaration(source,'ALL_TO_FOLLOW_ARTICLES'):'';
 const code=(prefix+declaration(source,name)).replaceAll('import.meta.env.BASE_URL',JSON.stringify(base));
 const js=transformSync(code,{loader:'ts',format:'cjs'}).code;
 const cards=Function(js+';return '+name)();
 for(const card of cards)catalog.push({id:card.id,name:card.name,dates:card.dates,work:card.notableWork,image:card.image,collection,url:origin+base+'share/'+collection+'/'+card.id+'/'});
}
fs.mkdirSync('src/data',{recursive:true});fs.writeFileSync('src/data/shareCatalog.json',JSON.stringify(catalog,null,2)+'\n');
const escapeHtml=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for(const item of catalog){
 const title=item.name+' — '+item.work;const description='Listen to '+item.work+' by '+item.name+' ('+item.dates+'). Forgotten orchestral music 1850–1950.';
 const image=new URL(item.image,origin).href;const destination=base+'?collection='+item.collection+'&composer='+encodeURIComponent(item.id);
 const tags=[['property','og:title',title],['property','og:description',description],['property','og:type','article'],['property','og:url',item.url],['property','og:image',image],['property','og:image:alt',item.name],['property','og:site_name','Forgotten Composers'],['name','twitter:card','summary'],['name','twitter:title',title],['name','twitter:description',description],['name','twitter:image',image]].map(([attr,key,value])=>'<meta '+attr+'="'+key+'" content="'+escapeHtml(value)+'">').join('\n');
 const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escapeHtml(title)+'</title><meta name="description" content="'+escapeHtml(description)+'">'+tags+'<link rel="canonical" href="'+item.url+'"></head><body><h1>'+escapeHtml(item.name)+'</h1><p>'+escapeHtml(item.work)+'</p><a href="'+escapeHtml(destination)+'">Open recording</a><script>location.replace('+JSON.stringify(destination)+')</script></body></html>';
 const dir=path.join('public','share',item.collection,item.id);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html);
}
let html=fs.readFileSync('index.html','utf8');
const defaultImage=catalog[0]?new URL(catalog[0].image,origin).href:origin+base+'queens-hall-no-caption.webp';
for(const [property,value] of [['og:url',origin+base],['og:image',defaultImage],['og:image:alt','Forgotten Composers'],['og:site_name','Forgotten Composers']]){if(!html.includes('property="'+property+'"'))html=html.replace('</head>','<meta property="'+property+'" content="'+escapeHtml(value)+'">\n</head>');}
fs.writeFileSync('index.html',html);console.log('Generated '+catalog.length+' composer share pages for '+repository);
