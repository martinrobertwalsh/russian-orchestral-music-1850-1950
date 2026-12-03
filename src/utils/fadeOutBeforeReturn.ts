import type {YouTubeWorkPlayerController} from './youtubePlayer';
/** Leave only after a 1.5-second audible fade; cancel cleanly on unmount. */
export type NavigationAudioPlayer=Pick<YouTubeWorkPlayerController,'isPlaying'|'isBuffering'|'isMuted'|'volume'|'pause'|'setUserVolume'>;
export function fadeOutBeforeReturn(player:NavigationAudioPlayer,leave:()=>void):()=>void{
 if(!player.isPlaying||player.isMuted){player.pause();leave();return()=>{};}
 const originalVolume=player.volume;const started=performance.now();let finished=false;
 const timer=window.setInterval(()=>{
  const progress=Math.min(1,(performance.now()-started)/1500);
  player.setUserVolume(originalVolume*(1-progress));
  if(progress>=1){finished=true;window.clearInterval(timer);player.pause();player.setUserVolume(originalVolume);leave();}
 },25);
 return()=>{window.clearInterval(timer);if(!finished)player.setUserVolume(originalVolume);};
}
