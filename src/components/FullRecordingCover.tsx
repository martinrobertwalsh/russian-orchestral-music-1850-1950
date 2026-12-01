import React,{useEffect,useRef,useState} from 'react';
const samplePortraits:Record<string,string>={};
interface CoverDetails{composerName?:string;dates?:string;portraitSrc?:string;workTitle?:string;workSubtitle?:string;}
export function FullRecordingCover({title,details,sample=false}:{title:string;details?:CoverDetails;sample?:boolean}){
 const root=useRef<HTMLDivElement>(null);
 const [discovered,setDiscovered]=useState<CoverDetails>({});
 useEffect(()=>{
  const article=root.current?.closest('article');
  const heading=article?.querySelector('h1')?.textContent?.trim()||'';
  const dateMatch=heading.match(/\(?([12]\d{3}\s*[–—-]\s*[12]\d{3})\)?/);
  const name=heading.replace(/\s*\(?[12]\d{3}\s*[–—-]\s*[12]\d{3}\)?/,'').trim();
  const parts=title.split(/\s+[—–-]\s+/);
  const portrait=article?.querySelector<HTMLImageElement>('figure img');
  setDiscovered({composerName:name||parts[0],dates:dateMatch?.[1]||'',portraitSrc:portrait?.src||(samplePortraits[name]?import.meta.env.BASE_URL+samplePortraits[name]:undefined),workTitle:sample?(article?.querySelector('h2')?.textContent?.trim()||parts.slice(1).join(' — ')):(parts.length>1?parts.slice(1).join(' — '):title)});
 },[title,sample]);
 const cover={...discovered,...details};
 const work=[cover.workTitle,cover.workSubtitle].filter(Boolean).join(' — ');
 const plainWork=work
  .replace(/\bOp(?:us)?\.?\s*\d+[a-z]?(?:\s*[,;]?\s*No\.?\s*\d+)?/gi,'')
  .replace(/\([^)]*\b(?:18|19|20)\d{2}[^)]*\)/g,'')
  .replace(/\b(?:18|19|20)\d{2}(?:\s*[–—-]\s*\d{2,4})?\b/g,'')
  .replace(/\s*[,;–—-]\s*(?=$)/g,'').replace(/\s*[,;]\s*(?=[–—-])/g,'')
  .replace(/\s*[–—-]\s*$/,'').replace(/\s{2,}/g,' ').trim();
 if(!sample)return <div ref={root} className="relative w-full h-full bg-white text-stone-900 flex flex-col items-center justify-center px-[8%] text-center" style={{containerType:'inline-size',fontFamily:"'Cormorant Garamond', Georgia, serif"}}>
  <div style={{fontSize:plainWork.length>65?'4.5cqw':'6.2cqw',lineHeight:1.15}}>{plainWork}</div>
  <div style={{fontSize:'4.3cqw',lineHeight:1.12,marginTop:'3cqw'}}>{cover.composerName}</div>
 </div>;
 const workSize=work.length>85?'3.8cqw':work.length>55?'4.5cqw':'5.8cqw';
 return <div ref={root} className="relative w-full h-full bg-[#241a14] text-[#d6b773]" style={{containerType:'inline-size'}}>
 <div className="absolute inset-[5%] border border-[#80673e]"/>
 {!sample&&cover.portraitSrc&&<img src={cover.portraitSrc} alt={cover.composerName||''} className="absolute left-[11.7%] top-[20.5%] w-[25.5%] h-[59%] object-cover object-top border-[2px] border-[#80673e]"/>}
 <div className={sample?'absolute left-[10%] top-[15%] w-[80%] h-[65%] flex flex-col items-center justify-center text-center':'absolute left-[39%] top-[15%] w-[55%] h-[69%] flex flex-col items-center justify-center text-center'} style={{fontFamily:'Georgia,serif'}}>
 <div style={{fontSize:'5.6cqw',lineHeight:1.08}}>{cover.composerName}</div>
 {cover.dates&&<div style={{fontSize:'3.7cqw',lineHeight:1.15,marginTop:'1.4cqw'}}>{cover.dates}</div>}
 <div style={{fontSize:workSize,lineHeight:1.15,marginTop:'2.4cqw'}}>{work}</div>
 </div>{sample&&<div className="absolute bottom-[9%] left-[10%] w-[80%] text-center" style={{fontFamily:'Georgia,serif',fontSize:'3.7cqw',fontWeight:700,letterSpacing:'0.08em'}}>SAMPLE ONLY</div>}</div>;
}
