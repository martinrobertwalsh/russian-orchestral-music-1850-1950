import {useLayoutEffect,useState,type RefObject} from 'react';

/** Name each reading link from its own recording, including multi-work pages. */
export function useReadingButtonLabel(trigger:RefObject<HTMLButtonElement|null>,kind:'CONTEXT'|'Biography'){
 const [label,setLabel]=useState('');
 useLayoutEffect(()=>{
  const button=trigger.current,article=button?.closest('article');if(!button||!article)return;
  const withoutDates=(text:string)=>text.replace(/\([^()]*(?:\b(?:18|19|20)\d{2}\b|undated)[^()]*\)/gi,'').replace(/\s+/g,' ').trim();
  const update=()=>{
   if(kind==='CONTEXT'){
    const headings=Array.from(article.querySelectorAll<HTMLElement>('.player-work-title'));
    const heading=headings.reverse().find(node=>Boolean(node.compareDocumentPosition(button)&Node.DOCUMENT_POSITION_FOLLOWING));
    const work=withoutDates(heading?.textContent??'');
    if(work)setLabel(`${work}: Context and reviews`.toLocaleUpperCase('en-GB'));
   }else{
    const composer=withoutDates(article.querySelector('.player-composer-name')?.textContent??'');
    const words=composer.split(/\s+/);let surname=words.at(-1)??'';
    if(/^(?:de|van|von|brandts)$/i.test(words.at(-2)??''))surname=words.slice(-2).join(' ');
    if(surname)setLabel(`${surname}: Brief biography`.toLocaleUpperCase('en-GB'));
   }
  };
  const observer=new MutationObserver(changes=>{
   if(changes.some(change=>(change.target instanceof Element?change.target:change.target.parentElement)?.closest('.player-details')))update();
  });
  observer.observe(article,{childList:true,characterData:true,subtree:true});update();
  return()=>observer.disconnect();
 },[trigger,kind]);
 return label;
}
