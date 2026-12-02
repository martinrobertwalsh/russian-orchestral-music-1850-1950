import {useEffect} from 'react';
let sharedComposerOpened=false;
export function useSharedComposer(cards:ReadonlyArray<{id:string}>,onSelect?:((id:string)=>void)){
 useEffect(()=>{if(sharedComposerOpened||!onSelect)return;const id=new URLSearchParams(window.location.search).get('composer');if(id&&cards.some(card=>card.id===id)){sharedComposerOpened=true;onSelect(id);}},[cards,onSelect]);
}
export function initialSharedCollection():'archive'|'to-follow'{return new URLSearchParams(window.location.search).get('collection')==='to-follow'?'to-follow':'archive';}
