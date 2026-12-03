import {returnToPlayerArrow} from '../utils/returnToPlayerArrow';
import React,{useEffect,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {X} from 'lucide-react';

export function ReadOnPopup({id,children}:{id:string;children:React.ReactNode}){
 const [open,setOpen]=useState(false);const panel=useRef<HTMLDivElement>(null);const trigger=useRef<HTMLButtonElement>(null);
 const close=()=>{setOpen(false);returnToPlayerArrow(trigger.current);};
 useEffect(()=>{
  if(!open)return;
  const previous=document.body.style.overflow;document.body.style.overflow='hidden';
  panel.current?.querySelector<HTMLButtonElement>('button')?.focus();
  const onKey=(event:KeyboardEvent)=>{
   const otherDialogs=Array.from(document.querySelectorAll<HTMLElement>('[aria-modal="true"]')).filter(element=>element!==panel.current&&element.getClientRects().length);
   if(otherDialogs.length)return;
   if(event.key==='Escape'){event.preventDefault();close();}
   if(event.key==='Tab'){const items=Array.from(panel.current?.querySelectorAll<HTMLElement>('button,a[href],input,[tabindex="0"]')??[]).filter(element=>element.getClientRects().length);const first=items[0],last=items.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}}
  };
  window.addEventListener('keydown',onKey);return()=>{document.body.style.overflow=previous;window.removeEventListener('keydown',onKey);trigger.current?.focus({preventScroll:true});};
 },[open]);
 const snippetLinks:React.ReactNode[]=[];const externalModals:React.ReactNode[]=[];
 const textOf=(node:React.ReactNode):string=>typeof node==='string'||typeof node==='number'?String(node):Array.isArray(node)?node.map(textOf).join(' '):React.isValidElement<{children?:React.ReactNode}>(node)?textOf(node.props.children):'';
 const extract=(node:React.ReactNode):React.ReactNode=>{
  if(!React.isValidElement<Record<string,any>>(node))return node;
  const props=node.props;
  if((node.type==='button'&&/score\s+snippet/i.test(textOf(props.children)))||/score\s+snippet/i.test(props.buttonLabel??'')){snippetLinks.push(React.cloneElement(node,{key:'score-'+snippetLinks.length}));return null;}
  if((typeof node.type==='function'&&typeof props.onClose==='function'&&typeof props.src==='string')||(typeof props.className==='string'&&/\bfixed\b/.test(props.className)&&/\binset-0\b/.test(props.className))){externalModals.push(React.cloneElement(node,{key:'modal-'+externalModals.length}));return null;}
  return props.children===undefined?node:React.cloneElement(node,{},React.Children.map(props.children,extract));
 };
 const reading=React.Children.map(children,extract);
 return <>{externalModals}{snippetLinks.length>0&&<div className="recording-score-snippets mt-4 mb-2 flex flex-wrap gap-3">{snippetLinks}</div>}<button ref={trigger} type="button" onClick={()=>setOpen(true)} className="mt-5 inline-block font-serif text-3xl sm:text-4xl text-black underline underline-offset-8 hover:text-black cursor-pointer">Read on ....</button>{open&&createPortal(<div className="fixed inset-0 z-40 bg-stone-950/75 flex items-center justify-center p-4" onClick={close}><div ref={panel} role="dialog" aria-modal="true" aria-labelledby={id+'-read-on-title'} className="w-full max-w-4xl max-h-[85dvh] overflow-y-auto overscroll-contain bg-[#FAF8F5] rounded-lg border border-[#bda77e] shadow-2xl" onClick={event=>event.stopPropagation()}><div className="sticky top-0 z-10 flex items-center justify-between gap-4 p-4 bg-[#FAF8F5] border-b border-stone-200"><h2 id={id+'-read-on-title'} className="font-serif text-2xl text-amber-900">Read on ....</h2><button type="button" aria-label="Close Read on popup" onClick={close} className="cursor-pointer"><X className="w-7 h-7"/></button></div><div className="p-4 sm:p-6">{reading}</div></div></div>,document.body)}</>;
}
