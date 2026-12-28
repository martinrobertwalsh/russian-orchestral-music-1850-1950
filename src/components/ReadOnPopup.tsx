import biographyCatalog from '../data/shareCatalog.json';
import {useReadingButtonLabel} from '../utils/useReadingButtonLabel';
import {withoutSymphonyKey} from '../utils/symphonyTitle.mjs';
import {useRecordingControlsAlignment} from '../utils/useRecordingControlsAlignment';
import {ScoreSnippetTrigger} from './ScoreSnippetTrigger';
import {withoutSymphonyKeysInText} from '../utils/symphonyTitleText';
import {returnToPlayerArrow} from '../utils/returnToPlayerArrow';
import React,{useEffect,useId,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {X} from 'lucide-react';
import {ShowComposerHeading} from './PlayerHeading';

export const InAboutPopup=React.createContext(false);

const textOf=(node:React.ReactNode):string=>typeof node==='string'||typeof node==='number'?String(node):Array.isArray(node)?node.map(textOf).join(' '):React.isValidElement<{children?:React.ReactNode}>(node)?textOf(node.props.children):'';

function isOverviewHeading(node:React.ReactNode):boolean {
 return React.isValidElement<{children?:React.ReactNode}>(node)
  && typeof node.type==='string' && /^h[1-6]$/.test(node.type)
  && /^(?:work )?overview$/i.test(textOf(node.props.children).trim());
}

function withoutLinks(children:React.ReactNode,moveOverview=false):React.ReactNode {
 return React.Children.map(children,child=>{
  if(!React.isValidElement<{children?:React.ReactNode}>(child))return child;
  if(child.type==='hr')return null;
  if(moveOverview&&isOverviewHeading(child))return null;
  const content=withoutLinks(child.props.children,moveOverview);
  const isLayout=child.type===React.Fragment
   || (typeof child.type==='string'&&/^(?:article|section|main|header|footer|div|p)$/.test(child.type));
  if(isLayout&&!React.Children.toArray(content).some(node=>typeof node!=='string'||node.trim()))return null;
  if(child.type==='a')return <>{content}</>;
  if(typeof child.type==='string'&&/^h[1-6]$/.test(child.type)&&/^(?:Symphony|Symphonies|Sinfonie|Sinfonia)/i.test(textOf(child.props.children)))return React.cloneElement(child as React.ReactElement<Record<string,unknown>>,{'data-symphony-context-title':true},content);
  return child.props.children===undefined?child:React.cloneElement(child,{},content);
 });
}

export const noWorkNotesMessage='No work notes or reviews are currently available.';

type WorkReading={notes:React.ReactNode[];snippets:React.ReactNode[];contextTitle?:string;contextIntro?:string;movements?:readonly (string|null)[]};

export function splitRecordingReading(children:React.ReactNode){
 const works=new Map<number,WorkReading>();
 const overlays:React.ReactNode[]=[];
 const workAt=(index:number)=>{
  const work:WorkReading=works.get(index)??{notes:[],snippets:[]};
  works.set(index,work);
  return work;
 };
  const isReturnToTop=(child:React.ReactNode)=>React.isValidElement<{children?:React.ReactNode}>(child)
   &&child.type==='button'&&/^(?:return|back) to (?:the )?top\b/i.test(textOf(child.props.children).trim());
 const extract=(node:React.ReactNode,index=0):React.ReactNode=>{
  if(!React.isValidElement<Record<string,any>>(node))return node;
  if(isReturnToTop(node))return null;
  const props=node.props;
  if(node.type==='div'||node.type==='footer'){
   const children=React.Children.toArray(props.children);
   const remaining=children.filter(child=>!isReturnToTop(child));
   if(remaining.length!==children.length){
    if(!remaining.some(child=>typeof child!=='string'||child.trim()))return null;
    const className=props.className?.replace(/\bborder-t\b/g,'').trim();
    return extract(React.cloneElement(node,{className},remaining),index);
   }
  }
  const target=props['data-work-about'] as number | number[] | undefined;
  const recordings=target===undefined?[]:Array.isArray(target)?target:[target];
  const recording=recordings[0]??index;
  if(node.type===ScoreSnippetTrigger||(node.type==='button'&&/score\s+snippet/i.test(textOf(props.children)))||/score\s+snippet/i.test(props.buttonLabel??'')){
   const snippets=workAt(recording).snippets;
   const snippet=node.type==='button'
    ?React.cloneElement(node,{},<><span className="shrink-0 text-base leading-none" aria-hidden="true">♫</span><span>Score snippet</span></>)
    :node;
   snippets.push(<div key={snippets.length} className="recording-snippet-control">{snippet}</div>);
   return null;
  }
  if((typeof node.type==='function'&&typeof props.onClose==='function'&&typeof props.src==='string')||(typeof props.className==='string'&&/\bfixed\b/.test(props.className)&&/\binset-0\b/.test(props.className))){
   overlays.push(React.cloneElement(node,{key:'modal-'+overlays.length}));
   return null;
  }
  const content=props.children===undefined?(props['data-work-movements']?null:node):React.cloneElement(node,{'data-work-movements':undefined},React.Children.map(props.children,child=>extract(child,recording)));
  if(!recordings.length)return content;
  recordings.forEach(recording=>{
   const work=workAt(recording);
   if(props['data-work-context-title'])work.contextTitle=props['data-work-context-title'];
   if(props['data-work-context-intro'])work.contextIntro=props['data-work-context-intro'];
   if(props['data-work-movements'])work.movements=props['data-work-movements'];
   const {notes}=work;
   if(content!==null)notes.push(<React.Fragment key={notes.length}>{content}</React.Fragment>);
  });
  return null;
 };
 const biography=React.Children.map(children,node=>extract(node));
 return {biography,works,overlays};
}


/** Keep the shared context heading separate from the original work notes. */
function contextNotes(children:React.ReactNode,title:string):React.ReactNode {
 const normal=(text:string)=>withoutSymphonyKey(text).replace(/\([^()]*\)/g,'').replace(/\bOp(?:us)?\.?\s*\d+[a-z]?/gi,'').replace(/[^a-z0-9]/gi,'').toLowerCase();
 const visit=(nodes:React.ReactNode):React.ReactNode=>React.Children.map(nodes,node=>{
  if(!React.isValidElement<{children?:React.ReactNode}>(node))return node;
  if(typeof node.type==='string'&&/^h[1-6]$/.test(node.type)){
   const text=textOf(node.props.children).trim();
   if(/^(?:(?:work )?(?:notes|overview)|context)$/i.test(text)||(title&&normal(text)===normal(title)))return null;
  }
  return node.props.children===undefined?node:React.cloneElement(node,{},visit(node.props.children));
 });
 return visit(withoutLinks(children,true));
}

export function ReadingButton({label,children,movements,contextTitle,contextIntro}:{contextTitle?:string;contextIntro?:string;label:'CONTEXT'|'Biography';children:React.ReactNode;movements?:WorkReading['movements']}){
 const showOverview=label==='CONTEXT'&&React.Children.toArray(children).length>0
  && textOf(children).trim()!==noWorkNotesMessage;
 const [open,setOpen]=useState(false);
 const [portrait,setPortrait]=useState<{image:string;name:string;side:string}|null>(null);
 const [contextWork,setContextWork]=useState('');
 const panel=useRef<HTMLDivElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 const title=useId();
 const automaticLabel=useReadingButtonLabel(trigger,label);
 const close=()=>{setOpen(false);if(label==='Biography')returnToPlayerArrow(trigger.current);};
 useEffect(()=>{
  if(!open)return;
  const previous=document.body.style.overflow;
  document.body.style.overflow='hidden';
  panel.current?.querySelector<HTMLButtonElement>('button')?.focus();
  const onKey=(event:KeyboardEvent)=>{
   const otherDialogs=Array.from(document.querySelectorAll<HTMLElement>('[aria-modal="true"]')).some(element=>element!==panel.current&&element.getClientRects().length);
   if(otherDialogs)return;
   if(event.key==='Escape'){event.preventDefault();close();}
   if(event.key==='Tab'){
    const items=Array.from(panel.current?.querySelectorAll<HTMLElement>('button,a[href],input,[tabindex="0"]')??[]).filter(element=>element.getClientRects().length);
    const first=items[0],last=items.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
   }
  };
  window.addEventListener('keydown',onKey);
  return()=>{document.body.style.overflow=previous;window.removeEventListener('keydown',onKey);trigger.current?.focus({preventScroll:true});};
 },[open]);
 return <>
  <button ref={trigger} type="button" aria-haspopup="dialog" onClick={()=>{
    if(label==='CONTEXT'){
     const headings=Array.from(trigger.current?.closest('article')?.querySelectorAll<HTMLElement>('.player-work-title')??[]);
     const heading=headings.reverse().find(item=>trigger.current&&Boolean(item.compareDocumentPosition(trigger.current)&Node.DOCUMENT_POSITION_FOLLOWING));
     setContextWork(contextTitle??heading?.dataset.contextWork??heading?.textContent?.trim()??'');
    }
    if(label==='Biography'){
     const normal=(value:string)=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/gi,'').toLowerCase();
     const article=trigger.current?.closest('article');
     const name=(article?.querySelector('.player-composer-name')?.textContent??'').replace(/\([^()]*\)/g,'').trim();
     let selectedId='';try{selectedId=sessionStorage.getItem('fc-current-composer:'+import.meta.env.BASE_URL)??'';}catch{}
     const item=biographyCatalog.find(entry=>normal(entry.name)===normal(name))??biographyCatalog.find(entry=>entry.id===selectedId);
     const hash=item?.id.split('').reduce((value,char)=>((value*31)+char.charCodeAt(0))>>>0,0)??0;
     setPortrait(item?.image?{image:item.image,name:item.name,side:hash%2?'left':'right'}:null);
    }
    setOpen(true);
   }} className="recording-reading-button">{automaticLabel||(label==='CONTEXT'?'Overview':label)}</button>
  {open&&createPortal(
   <div className="fixed inset-0 z-40 bg-stone-950/75 flex items-center justify-center p-4" onClick={close}>
    <div ref={panel} role="dialog" aria-modal="true" aria-labelledby={title} className="w-full max-w-4xl max-h-[85dvh] overflow-y-auto overscroll-contain bg-[#FAF8F5] rounded-lg border border-[#bda77e] shadow-2xl" onClick={event=>event.stopPropagation()}>
     <div className={`sticky top-0 z-10 flex items-center justify-between gap-4 bg-[#FAF8F5] ${label==='CONTEXT'?'border-0 px-4 pt-4 pb-4 sm:px-6':'border-b border-stone-200 p-4'}`}>
      <h2 id={title} className="m-0 border-0 p-0 font-serif text-[1.05rem] font-bold uppercase leading-tight text-amber-900 sm:text-[1.225rem]">{label==='CONTEXT'?'Overview':label}</h2>
      <button type="button" aria-label={'Close '+label} onClick={close} className="cursor-pointer"><X className="w-7 h-7"/></button>
     </div>
     <div data-overview-promoted={showOverview||undefined} className={`recording-reading-content ${label==='CONTEXT'?'recording-context-content px-4 pt-0 pb-4 sm:px-6 sm:pb-6':'recording-biography-content p-4 sm:p-6'}`}>
      {contextWork&&<h3 data-symphony-context-title={/^(?:Symphony|Symphonies|Sinfonie|Sinfonia)\b/i.test(contextWork)||undefined} className="recording-context-work-title">{contextWork}</h3>}
      {contextIntro&&<p className="mb-4 font-serif text-lg">{contextIntro}</p>}
      {!!movements?.length&&<ul aria-label="Movements" className="mb-6 space-y-1 font-serif text-lg text-black">
       {movements.map((movement,index)=>(
        <li key={index} className="grid grid-cols-[4.25em_minmax(0,1fr)]">
         <span>{index+1}{['st','nd','rd'][index]??'th'} mov{movement&&' -'}</span>
         {movement&&<span>{movement}</span>}
        </li>
       ))}
      </ul>}
      {showOverview&&<h3 className="recording-context-notes-title">Work notes</h3>}
      {label==='CONTEXT'?<InAboutPopup.Provider value><div className="recording-context-notes">{contextNotes(children,contextWork)}</div></InAboutPopup.Provider>:<div className="biography-with-portrait">{portrait&&<img src={portrait.image} alt={portrait.name} className={'biography-side-portrait biography-portrait-'+portrait.side}/>} {withoutSymphonyKeysInText(children)}</div>}
     </div>
    </div>
   </div>,document.body)}
 </>;
}

export function RecordingLinks({work,biography,sample=false}:{work?:WorkReading;biography?:React.ReactNode;sample?:boolean}){
 const linksRef=useRecordingControlsAlignment();
 useEffect(()=>{
  const links=linksRef.current;if(!links)return;
  let cancelled=false;
  const align=()=>{
   if(cancelled)return;
   const buttons=Array.from(links.querySelectorAll<HTMLElement>('.recording-reading-button,.recording-snippet-control > button'));
   if(!buttons.length)return;
   let previous=links.previousElementSibling;let row:HTMLElement|null=null;
   while(previous&&!row){
    row=previous.matches('.recording-movement-buttons')?previous as HTMLElement:previous.querySelector<HTMLElement>('.recording-movement-buttons');
    if(previous.matches('.archive-audio-work-first'))break;
    previous=previous.previousElementSibling;
   }
   if(!row||!row.parentElement)return;
   const first=buttons[0].getBoundingClientRect(),last=buttons[buttons.length-1].getBoundingClientRect();
   if(last.top>first.top+5)return;
   row.style.width=(last.right-first.left)+'px';
   row.style.marginLeft=(first.left-row.parentElement.getBoundingClientRect().left)+'px';
   row.style.marginRight='0';
   row.style.display='grid';row.style.gridTemplateColumns='repeat('+row.children.length+', minmax(0,1fr))';
  };
  const observer=new ResizeObserver(align);observer.observe(links);
  links.querySelectorAll('.recording-reading-button,.recording-snippet-control > button').forEach(button=>observer.observe(button));
  window.addEventListener('resize',align);document.fonts.ready.then(align);align();
  return()=>{cancelled=true;observer.disconnect();window.removeEventListener('resize',align);};
 },[]);
 const hasNotes=sample
  ?React.Children.toArray(withoutLinks(work?.notes)).length>0&&textOf(work?.notes).trim()!==noWorkNotesMessage
  :!!work?.notes.length;
 const movements=sample&&!hasNotes?undefined:work?.movements;
 return <div ref={linksRef} className="recording-score-snippets mt-4 mb-2">
  {work?.snippets}
  <ReadingButton label="CONTEXT" movements={movements} contextTitle={work?.contextTitle} contextIntro={work?.contextIntro}>{hasNotes?work?.notes:!movements?.length&&<p className="font-serif text-lg">{noWorkNotesMessage}</p>}</ReadingButton>
  {biography!==undefined&&<ReadingButton label="Biography">{biography}</ReadingButton>}
 </div>;
}

export function ReadOnPopup({children,recordings}:{id:string;children:React.ReactNode;recordings?:React.ReactNode[]}){
 const {biography,works,overlays}=splitRecordingReading(children);
 return <>
  {recordings?recordings.map((player,index)=><ShowComposerHeading.Provider key={index} value={index===0}>{player}<RecordingLinks work={works.get(index)} biography={index===0?biography:undefined}/></ShowComposerHeading.Provider>):<RecordingLinks work={works.get(0)} biography={biography}/>}
  {recordings?.length===0&&<ReadingButton label="Biography">{biography}</ReadingButton>}
  {overlays}
 </>;
}
