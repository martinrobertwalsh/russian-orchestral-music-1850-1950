/** Restore the originating menu after its Welcome or Contact popup closes. */
export function initMenuModalReturn(){
 let selected:string|null=null,sawPopup=false;
 document.addEventListener('click',event=>{
  const target=event.target instanceof Element?event.target.closest<HTMLElement>('[data-menu-popup]'):null;
  if(target){selected=target.dataset.menuPopup??null;sawPopup=false;}
 },true);
 new MutationObserver(()=>{
  if(!selected)return;
  const selector=selected==='welcome'?'button[aria-label="Close welcome message"]':'button[aria-label="Close contact"]';
  const close=document.querySelector<HTMLElement>(selector);
  if(close&&close.getClientRects().length){sawPopup=true;return;}
  if(sawPopup){selected=null;sawPopup=false;window.dispatchEvent(new CustomEvent('fc-reopen-menu'));}
 }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open','hidden']});
}
