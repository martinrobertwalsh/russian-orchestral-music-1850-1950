import {useLayoutEffect,useRef} from 'react';
/** Anchor reading controls to the actual preceding player, including nested legacy layouts. */
export function useRecordingControlsAlignment(){
 const ref=useRef<HTMLDivElement>(null);
 useLayoutEffect(()=>{
  const links=ref.current,article=links?.closest('article');if(!links||!article)return;
  let cancelled=false;
  const align=()=>{
   if(cancelled||!links.parentElement)return;
   const players=Array.from(article.querySelectorAll<HTMLElement>('.archive-audio-work-first'));
   const player=players.filter(item=>Boolean(item.compareDocumentPosition(links)&Node.DOCUMENT_POSITION_FOLLOWING)).at(-1);
   if(!player)return;
   const bounds=player.getBoundingClientRect(),parent=links.parentElement.getBoundingClientRect();
   if(!bounds.width)return;
   links.style.width=bounds.width+'px';
   const parentStyle=getComputedStyle(links.parentElement);
   const contentLeft=parent.left+parseFloat(parentStyle.paddingLeft||'0')+parseFloat(parentStyle.borderLeftWidth||'0');
   links.style.marginLeft=Math.max(0,bounds.left-contentLeft)+'px';links.style.marginRight='0';
  };
  const observer=new ResizeObserver(align);observer.observe(links.parentElement!);
  article.querySelectorAll('.archive-audio-work-first').forEach(player=>observer.observe(player));
  window.addEventListener('resize',align);document.fonts.ready.then(align);align();
  return()=>{cancelled=true;observer.disconnect();window.removeEventListener('resize',align);};
 },[]);
 return ref;
}
