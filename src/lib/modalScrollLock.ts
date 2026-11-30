// One scroll-lock owner for native dialogs and archival popups.
export function initModalScrollLock(){
 let pending=0;
 const update=()=>{
  pending=0;
  const open=Array.from(document.querySelectorAll<HTMLElement>('[aria-modal="true"], [role="dialog"], .fixed.inset-0, dialog[open]')).some(element=>{
   const dialog=element.closest('dialog');
   if(dialog&&!dialog.open)return false;
   return !element.hidden&&element.getAttribute('aria-hidden')!=='true'&&element.getClientRects().length>0;
  });
  document.documentElement.classList.toggle('archival-popup-open',open);
  document.body.classList.toggle('archival-popup-open',open);
 };
 const schedule=()=>{if(!pending)pending=requestAnimationFrame(update);};
 new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','open','hidden','aria-hidden','aria-modal','role']});
 window.addEventListener('resize',schedule);document.addEventListener('close',schedule,true);document.addEventListener('cancel',schedule,true);window.addEventListener('pageshow',schedule);
 update();
}
