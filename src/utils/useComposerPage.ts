import {useEffect,useState} from 'react';
export function useComposerPage(){
 const [isComposerPage,setIsComposerPage]=useState(false);
 useEffect(()=>{const main=document.querySelector('main');if(!main)return;const update=()=>setIsComposerPage(Boolean(main.querySelector('article h1')));update();const observer=new MutationObserver(update);observer.observe(main,{childList:true,subtree:true});return()=>observer.disconnect();},[]);
 return isComposerPage;
}
