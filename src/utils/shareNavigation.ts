import {useEffect} from 'react';
let sharedComposerOpened=false;
function sharedPage(){
 const query=new URLSearchParams(window.location.search);
 const path=(window.location.pathname.split('/share/')[1]||'').split('/').filter(Boolean);
 return {id:query.get('composer')||path[1],collection:query.get('collection')||path[0]};
}
export function useSharedComposer(cards:ReadonlyArray<{id:string}>,onSelect?:((id:string)=>void)){
 useEffect(()=>{const open=(event:Event)=>{const id=(event as CustomEvent<string>).detail;if(onSelect&&cards.some(card=>card.id===id))onSelect(id);};window.addEventListener('fc-history-composer',open);return()=>window.removeEventListener('fc-history-composer',open);},[cards,onSelect]);
 useEffect(()=>{if(sharedComposerOpened||!onSelect)return;const {id}=sharedPage();if(id&&cards.some(card=>card.id===id)){sharedComposerOpened=true;onSelect(id);}},[cards,onSelect]);
}
export function initialSharedCollection():'archive'|'to-follow'{return sharedPage().collection==='to-follow'?'to-follow':'archive';}
