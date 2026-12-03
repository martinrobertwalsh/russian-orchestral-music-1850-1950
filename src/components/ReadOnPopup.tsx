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
  if(moveOverview&&child.type==='div'&&React.Children.toArray(child.props.children).some(isOverviewHeading)&&!React.Children.toArray(content).length)return null;
  if(child.type==='a')return <>{content}</>;
  return child.props.children===undefined?child:React.cloneElement(child,{},content);
 });
}

function biographyInline(children:React.ReactNode):React.ReactNode {
 return React.Children.map(children,child=>{
  if(typeof child==='string'||typeof child==='number')return child;
  if(!React.isValidElement<{children?:React.ReactNode;href?:string;target?:string;rel?:string}>(child))return null;
  const content=biographyInline(child.props.children);
  if(child.type==='a'&&child.props.href&&React.Children.toArray(content).length){
   return <a href={child.props.href} target={child.props.target} rel={child.props.rel} className="text-amber-900 underline">{content}</a>;
  }
  if(typeof child.type==='string'&&/^(?:em|strong|i|b|cite|q|sup|sub)$/.test(child.type)){
   return React.createElement(child.type,null,content);
  }
  return child.type==='br'?' ':content;
 });
}

function biographyParagraphs(children:React.ReactNode):React.ReactNode {
 return React.Children.map(children,child=>{
  if(!React.isValidElement<{children?:React.ReactNode}>(child))return null;
  if(child.type==='p'||child.type==='a'){
   const content=biographyInline(child.type==='p'?child.props.children:child);
   return React.Children.toArray(content).length?<p>{content}</p>:null;
  }
  if(typeof child.type==='string'&&/^(?:h[1-6]|header|figure|button|nav|form|footer|dialog)$/.test(child.type))return null;
  return biographyParagraphs(child.props.children);
 });
}

type WorkReading={notes:React.ReactNode[];snippets:React.ReactNode[];movements?:readonly (string|null)[]};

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
  if((node.type==='button'&&/score\s+snippet/i.test(textOf(props.children)))||/score\s+snippet/i.test(props.buttonLabel??'')){
   const snippets=workAt(recording).snippets;
   snippets.push(<div key={snippets.length} className="recording-snippet-control">{node}</div>);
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
   if(props['data-work-movements'])work.movements=props['data-work-movements'];
   const {notes}=work;
   if(content!==null)notes.push(<React.Fragment key={notes.length}>{content}</React.Fragment>);
  });
  return null;
 };
 const biography=React.Children.map(children,node=>extract(node));
 return {biography,works,overlays};
}

export function ReadingButton({label,children,movements}:{label:'CONTEXT'|'Biography';children:React.ReactNode;movements?:WorkReading['movements']}){
 const showOverview=label==='CONTEXT'&&!!movements?.length&&React.Children.toArray(children).length>0
  && textOf(children).trim()!=='No work notes or reviews are currently available.';
 const [open,setOpen]=useState(false);
 const panel=useRef<HTMLDivElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 const title=useId();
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
  <button ref={trigger} type="button" aria-haspopup="dialog" onClick={()=>setOpen(true)} className="recording-reading-button">{label.toUpperCase()}</button>
  {open&&createPortal(
   <div className="fixed inset-0 z-40 bg-stone-950/75 flex items-center justify-center p-4" onClick={close}>
    <div ref={panel} role="dialog" aria-modal="true" aria-labelledby={title} className="w-full max-w-4xl max-h-[85dvh] overflow-y-auto overscroll-contain bg-[#FAF8F5] rounded-lg border border-[#bda77e] shadow-2xl" onClick={event=>event.stopPropagation()}>
     <div className={`sticky top-0 z-10 flex items-center justify-between gap-4 bg-[#FAF8F5] ${label==='CONTEXT'?'border-0 px-4 pt-4 pb-4 sm:px-6':'px-4 pt-4 sm:px-6'}`}>
      <h2 id={title} className="m-0 border-0 p-0 font-serif text-3xl font-bold leading-tight sm:text-4xl text-amber-900">{label==='CONTEXT'?'Context':label}</h2>
      <button type="button" aria-label={'Close '+label} onClick={close} className="cursor-pointer"><X className="w-7 h-7"/></button>
     </div>
     <div data-overview-promoted={showOverview||undefined} className={`recording-reading-content ${label==='CONTEXT'?'recording-context-content px-4 pt-0 pb-4 sm:px-6 sm:pb-6':'space-y-4 px-4 pb-6 pt-[2lh] font-serif text-lg leading-relaxed text-stone-900 sm:px-6'}`}>
      {!!movements?.length&&<ul aria-label="Movements" className="mb-6 space-y-1 font-serif text-lg text-black">
       {movements.map((movement,index)=>(
        <li key={index} className="grid grid-cols-[4.25em_minmax(0,1fr)]">
         <span>{index+1}{['st','nd','rd'][index]??'th'} mov{movement&&' -'}</span>
         {movement&&<span>{movement}</span>}
        </li>
       ))}
      </ul>}
      {showOverview&&<h3 className="mb-3 font-serif text-xl font-bold text-amber-900 sm:text-2xl">Work overview</h3>}
      {label==='CONTEXT'?<InAboutPopup.Provider value>{withoutLinks(children,showOverview)}</InAboutPopup.Provider>:biographyParagraphs(children)}
     </div>
    </div>
   </div>,document.body)}
 </>;
}

export function RecordingLinks({work,biography}:{work?:WorkReading;biography?:React.ReactNode}){
 return <div className="recording-score-snippets mt-4 mb-2">
  {work?.snippets}
  <ReadingButton label="CONTEXT" movements={work?.movements}>{work?.notes.length?work.notes:!work?.movements?.length&&<p className="font-serif text-lg">No work notes or reviews are currently available.</p>}</ReadingButton>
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
