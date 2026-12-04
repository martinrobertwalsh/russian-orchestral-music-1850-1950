import {createPortal} from 'react-dom';
import {withoutSymphonyKey} from '../utils/symphonyTitle.mjs';
import React,{createContext,useContext,useLayoutEffect,useRef,useState} from 'react';
import catalog from '../data/shareCatalog.json';

function textOf(node:React.ReactNode):string {
  if(typeof node==='string'||typeof node==='number')return String(node);
  if(Array.isArray(node))return node.map(textOf).join(' ');
  return React.isValidElement<{children?:React.ReactNode}>(node)?textOf(node.props.children):'';
}
const normal=(value:string)=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/gi,'').toLowerCase();
const withoutOpus=(value:string)=>value.replace(/\bOp(?:us)?\.?\s*\d+[a-z]?(?:\s*[,;]\s*No\.?\s*\d+)?/gi,'').replace(/\(\s*\)/g,'').replace(/\s*[,;]\s*(?=\(|$)/g,' ').replace(/\s{2,}/g,' ').trim();
const dateIn=(value:string)=>withoutOpus(value).match(/\(([^()]*(?:\b(?:18|19|20)\d{2}\b|undated)[^()]*)\)/i)?.[1]?.trim()??'';
const withoutDate=(value:string)=>withoutOpus(value).replace(/\([^()]*(?:\b(?:18|19|20)\d{2}\b|undated)[^()]*\)/gi,'').replace(/\s*[–—-]\s*$/,'').trim();


export const ShowComposerHeading=createContext(true);

/** Keep recording headings visible even when the biography popup is closed. */
export function PlayerHeading({title,caption,source='',workFirst=false}:{title:string;caption?:React.ReactNode;source?:string;workFirst?:boolean}) {
  const showComposer=useContext(ShowComposerHeading);
  const root=useRef<HTMLDivElement>(null);
  const [countryRow,setCountryRow]=useState<HTMLElement|null>(null);
  const [details,setDetails]=useState({name:'',dates:'',work:withoutDate(title),date:dateIn(title)});
  const captionText=textOf(caption);
  useLayoutEffect(()=>{
    const article=root.current?.closest('article');
    setCountryRow(workFirst?article?.closest('[aria-label="Music collection"]')?.querySelector<HTMLElement>('.country-collection-tabs')??null:null);
    const heading=article?.querySelector('h1')?.textContent?.trim()??'';
    const dates=heading.match(/\(?([12]\d{3}\s*[–—-]\s*[12]\d{3})\)?/)?.[1]??'';
    const name=heading.replace(/\s*\(?[12]\d{3}\s*[–—-]\s*[12]\d{3}\)?/,'').trim();
    const routeId=(window.location.pathname.split('/share/')[1]??'').split('/')[1]||new URLSearchParams(window.location.search).get('composer');
    let selectedId='';try{selectedId=sessionStorage.getItem('fc-current-composer:'+import.meta.env.BASE_URL)??'';}catch{}
    const item=catalog.find(entry=>normal(entry.name)===normal(name))
      ??catalog.find(entry=>entry.id===routeId)
      ??catalog.find(entry=>entry.id===selectedId)
      ??catalog.find(entry=>normal(source).includes(normal(entry.id)));
    const composer=name||item?.name||'';
    let work=title;
    const parts=title.split(/\s+[—–-]\s+/);
    const surname=composer.split(/\s+/).at(-1)??'';
    if(parts.length>1&&composer&&(normal(parts[0])===normal(composer)||normal(parts[0]).endsWith(normal(surname))))work=parts.slice(1).join(' — ');
    else if(composer&&normal(work).startsWith(normal(composer)))work=work.slice(composer.length).replace(/^\s*[—–:-]?\s*/,'');
    else if(surname&&work.startsWith(surname+' '))work=work.slice(surname.length+1);
    work=withoutDate(work);
    const segment=item?.work.split(/\s*[·;]\s*/).find(value=>{const a=normal(withoutDate(value)),b=normal(work);return a===b||(a.length>5&&b.length>5&&(a.includes(b)||b.includes(a)));});
    const preceding=Array.from(article?.querySelectorAll('h2')??[]).filter(element=>root.current&&Boolean(element.compareDocumentPosition(root.current)&Node.DOCUMENT_POSITION_FOLLOWING)).at(-1)?.textContent??'';
    setDetails({name:composer,dates:dates||item?.dates||'',work,date:dateIn(title)||dateIn(captionText)||dateIn(segment??'')||dateIn(preceding)});
  },[title,captionText,source,workFirst]);
  const contextWork=details.work!==withoutSymphonyKey(details.work)?[details.work,details.date&&("(" + details.date + ")")].filter(Boolean).join(" "):undefined;
  const composerHeading=showComposer&&(details.name||details.dates)&&<div className="player-composer-name" role={workFirst?undefined:'heading'} aria-level={workFirst?undefined:1}>{details.name}{details.dates&&<> <span className="player-composer-dates">({details.dates})</span></>}</div>;
  const workLabel=withoutSymphonyKey(details.work);
  const lastWordStart=workLabel.lastIndexOf(" ")+1;
  const workHeading=<div className="player-work-title" data-context-work={contextWork} role="heading" aria-level={workFirst?1:2}>{details.date?<>{workLabel.slice(0,lastWordStart)}<span className="whitespace-nowrap">{workLabel.slice(lastWordStart)} ({details.date})</span></>:workLabel}</div>;
  return <div ref={root} className={workFirst?'player-details player-details-work-first':'player-details'} aria-label="Recording details">
    {workFirst?<>{workHeading}{!countryRow&&composerHeading}</>:<>{composerHeading}{workHeading}</>}
    {countryRow&&showComposer&&details.name&&createPortal(<span className="recording-collection-composer">{details.name}</span>,countryRow)}
  </div>;
}
