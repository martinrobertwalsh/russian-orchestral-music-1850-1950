/** Wait for the popup and its scroll lock to close before locating the player. */
export function returnToPlayerArrow(trigger:HTMLElement|null){
 const article=trigger?.closest('article');
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  const arrow=article?.querySelector<HTMLButtonElement>('button[aria-label="Back to previous page"]');
  if(!arrow)return;
  arrow.focus({preventScroll:true});
  const nav=document.querySelector<HTMLElement>('nav:has(> .country-action-bar)');
  const offset=(nav?.getBoundingClientRect().height??0)+12;
  window.scrollTo({top:Math.max(0,window.scrollY+arrow.getBoundingClientRect().top-offset),behavior:'auto'});
 }));
}
