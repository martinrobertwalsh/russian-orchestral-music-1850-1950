import catalog from '../data/shareCatalog.json';
import React,{useEffect,useRef,useState} from 'react';
const samplePortraits:Record<string,string>={};
interface CoverDetails{composerName?:string;dates?:string;portraitSrc?:string;workTitle?:string;workSubtitle?:string;workDate?:string;}
export function FullRecordingCover({title,details,sample=false,caption,playing=false}:{title:string;details?:CoverDetails;sample?:boolean;caption?:React.ReactNode;playing?:boolean}){
 const root=useRef<HTMLDivElement>(null);
 const [discovered,setDiscovered]=useState<CoverDetails>({});
 useEffect(()=>{
  const article=root.current?.closest('article');
  const heading=article?.querySelector('h1')?.textContent?.trim()||'';
  const dateMatch=heading.match(/\(?([12]\d{3}\s*[–—-]\s*[12]\d{3})\)?/);
  const name=heading.replace(/\s*\(?[12]\d{3}\s*[–—-]\s*[12]\d{3}\)?/,'').trim();
  const parts=title.split(/\s+[—–-]\s+/);
  const portrait=article?.querySelector<HTMLImageElement>('figure img');
  const textOf=(node:React.ReactNode):string=>typeof node==='string'||typeof node==='number'?String(node):Array.isArray(node)?node.map(textOf).join(''):React.isValidElement<{children?:React.ReactNode}>(node)?textOf(node.props.children):'';
  const headingText=Array.from(article?.querySelectorAll('h2')??[]).filter(h=>root.current&&Boolean(h.compareDocumentPosition(root.current)&Node.DOCUMENT_POSITION_FOLLOWING)).at(-1)?.textContent??'';
  const dateSource=[headingText,textOf(caption),title].join(' ');
  const workDate=dateSource.match(/\(([^()]*(?:\b(?:18|19|20)\d{2}\b|undated)[^()]*)\)/i)?.[1]||textOf(caption).match(/\b(?:18|19|20)\d{2}\b/)?.[0]||'';
  setDiscovered({workDate,composerName:name||parts[0],dates:dateMatch?.[1]||'',portraitSrc:portrait?.src||(samplePortraits[name]?import.meta.env.BASE_URL+samplePortraits[name]:undefined),workTitle:sample?(article?.querySelector('h2')?.textContent?.trim()||parts.slice(1).join(' — ')):(parts.length>1?parts.slice(1).join(' — '):title)});
 },[title,sample,caption]);
 const cover={...discovered,...details};
 const work=[cover.workTitle,cover.workSubtitle].filter(Boolean).join(' — ');
 const plainWork=work
  .replace(/\bOp(?:us)?\.?\s*\d+[a-z]?(?:\s*[,;]?\s*No\.?\s*\d+)?/gi,'')
  .replace(/\([^)]*\b(?:18|19|20)\d{2}[^)]*\)/g,'')
  .replace(/\b(?:18|19|20)\d{2}(?:\s*[–—-]\s*\d{2,4})?\b/g,'')
  .replace(/\s*[,;–—-]\s*(?=$)/g,'').replace(/\s*[,;]\s*(?=[–—-])/g,'')
  .replace(/\s*[–—-]\s*$/,'').replace(/\s{2,}/g,' ').trim();
 useEffect(()=>{
  const article=root.current?.closest('article');if(!article||!plainWork)return;
  const titles=[plainWork,plainWork.replace(/\s+(?:in [A-G](?:[ -](?:flat|sharp))?(?: major| minor)?|for .*)$/i,'').trim()].filter(t=>t.length>5);
  const escape=(value:string)=>Array.from(value,char=>'.*+?^${}()|[]\\'.includes(char)?'\\'+char:char).join('');
  const matcher=new RegExp(titles.sort((a,b)=>b.length-a.length).map(escape).join('|'),'gi');
  article.querySelectorAll('p').forEach(paragraph=>{
   const walker=document.createTreeWalker(paragraph,NodeFilter.SHOW_TEXT);const nodes:Text[]=[];let node:Node|null;
   while((node=walker.nextNode()))if(!(node.parentElement?.closest('strong,button,script,style')))nodes.push(node as Text);
   nodes.forEach(text=>{const value=text.data;matcher.lastIndex=0;const matches=[...value.matchAll(matcher)];if(!matches.length)return;
    const fragment=document.createDocumentFragment();let offset=0;for(const match of matches){fragment.append(value.slice(offset,match.index));const strong=document.createElement('strong');strong.className='audio-work-reference';strong.textContent=match[0];fragment.append(strong);offset=match.index!+match[0].length;}fragment.append(value.slice(offset));text.replaceWith(fragment);
   });
   paragraph.querySelectorAll('a').forEach(link=>{if(link.querySelector('.audio-work-reference')){const span=document.createElement('span');span.append(...Array.from(link.childNodes));link.replaceWith(span);}});
  });
 },[plainWork]);
 const composer=cover.composerName||title.split(/\s+[—–-]\s+/)[0];
 const photo=cover.portraitSrc||catalog.find(entry=>entry.name===composer||title.startsWith(entry.name+' —'))?.image;
 const [photoVisible,setPhotoVisible]=useState(false);
 useEffect(()=>{if(!playing){setPhotoVisible(false);return;}const timer=window.setTimeout(()=>setPhotoVisible(true),30);return()=>window.clearTimeout(timer);},[playing,photo]);
 const portraitCover=photoVisible&&Boolean(photo);
 return <div ref={root} className="relative w-full h-full bg-white text-stone-900 flex flex-col items-center justify-center px-[8%] text-center overflow-hidden" style={{containerType:'inline-size',paddingBottom:sample?'8%':undefined,fontFamily:"'Cormorant Garamond', Georgia, serif",color:portraitCover?'#e5c16b':undefined,transition:'color 3s ease'}}>
  {photo&&<div aria-hidden="true" className="absolute inset-0" style={{opacity:portraitCover?1:0,transition:'opacity 3s ease',background:'#211c16'}}><img src={photo} alt="" className="absolute inset-0 w-full h-full object-contain"/><div className="absolute inset-0 bg-black/50"/></div>}
  <div className="relative w-full flex flex-col items-center justify-center" style={{textShadow:portraitCover?'0 2px 5px #000':undefined,transition:'text-shadow 3s ease'}}>
   <div style={{fontSize:plainWork.length>65?'7.25cqw':'10cqw',lineHeight:1.15}}>{plainWork}</div>
   {cover.workDate&&<div style={{fontSize:'5cqw',lineHeight:1.1,marginTop:'1cqw'}}>{cover.workDate}</div>}
   <div style={{fontSize:'6.75cqw',lineHeight:1.12,marginTop:'2cqw'}}>{cover.composerName}</div>
  </div>
  {sample&&<div className="absolute bottom-[3%] left-[8%] w-[84%]" style={{fontSize:'5.5cqw',fontWeight:700,letterSpacing:'0.06em'}}>SAMPLE ONLY</div>}
 </div>;
}
