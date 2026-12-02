import type {YouTubeWorkPlayerController} from './youtubePlayer';
import {fadeOutBeforeReturn} from './fadeOutBeforeReturn';

const players=new Map<symbol,()=>YouTubeWorkPlayerController>();
let replaying=false,pending=false;let cancellations:Array<()=>void>=[];
function navigationTarget(target:EventTarget|null):HTMLElement|null{
 if(!(target instanceof Element))return null;
 const element=target.closest<HTMLElement>('button,a[href]');if(!element)return null;
 if(element.matches('a')){
  const link=element as HTMLAnchorElement;
  if(link.target==='_blank'||link.hasAttribute('download'))return null;
  const destination=new URL(link.href,window.location.href);
  if(destination.origin===window.location.origin&&destination.pathname===window.location.pathname&&destination.search===window.location.search)return null;
  return element;
 }
 if(element.getAttribute('aria-haspopup')==='menu')return null;
 if(element.closest('nav,[aria-label="Choose collection"]'))return element;
 if(element.getAttribute('aria-label')==='Back to previous page')return element;
 if(/^back to (?:list|.*cards)$/i.test(element.textContent?.trim()??''))return element;
 return null;
}
function onNavigation(event:MouseEvent){
 if(replaying||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
 const target=navigationTarget(event.target);if(!target)return;
 const active=Array.from(players.values(),get=>get()).filter(player=>player.isPlaying||player.isBuffering);
 if(!active.length&&!pending)return;
 event.preventDefault();event.stopImmediatePropagation();
 if(pending)return;pending=true;let remaining=active.length;
 const finished=()=>{
  if(--remaining>0)return;
  pending=false;cancellations=[];
  if(!target.isConnected)return;
  replaying=true;try{target.click();}finally{replaying=false;}
 };
 cancellations=active.map(player=>fadeOutBeforeReturn(player,finished));
}
export function registerNavigationPlayer(getPlayer:()=>YouTubeWorkPlayerController){
 const key=Symbol();if(!players.size)document.addEventListener('click',onNavigation,true);
 players.set(key,getPlayer);
 return()=>{players.delete(key);if(!players.size){document.removeEventListener('click',onNavigation,true);cancellations.forEach(cancel=>cancel());cancellations=[];pending=false;}};
}
