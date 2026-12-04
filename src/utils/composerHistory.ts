/** Give in-page composer visits real Back/Forward entries, using the existing exit control. */
let composerOpen=false;
let initialized=false;
export function initComposerHistory(){
 if(initialized)return;initialized=true;
 window.addEventListener('fc-composer-index',()=>{
  composerOpen=false;
  if(history.state?.fcComposer)history.back();
 });
 window.addEventListener('popstate',event=>{
  const id=event.state?.fcComposer;
  if(id){
   composerOpen=true;
   window.dispatchEvent(new CustomEvent('fc-history-composer',{detail:id}));
  }else if(composerOpen){
   const back=document.querySelector<HTMLButtonElement>('button[aria-label="Composer index"]');
   if(back)back.click(); // The existing navigation listener supplies the audio fade.
   else {composerOpen=false;window.dispatchEvent(new CustomEvent('fc-composer-index'));}
  }
 });
}
export function rememberComposerVisit(id:string){
 if(history.state?.fcComposer===id){composerOpen=true;return;}
 if(!composerOpen){
  const state={...(history.state??{})};delete state.fcComposer;
  history.replaceState(state,'',window.location.href);
  history.pushState({...state,fcComposer:id},'',window.location.href);
 }else history.replaceState({...history.state,fcComposer:id},'',window.location.href);
 composerOpen=true;
}
