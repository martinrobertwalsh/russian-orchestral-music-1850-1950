import {useCallback,useEffect,useRef,useState} from 'react';
import type {YouTubeWorkPlayerController} from './youtubePlayer';
import {pauseOtherAudios} from './audioFade';

/** Apply the same silent lead-in to work-title links and player controls. */
type PlaybackController=Omit<YouTubeWorkPlayerController,'isLoading'>;
export function useDelayedPlayback(controller:PlaybackController):YouTubeWorkPlayerController{
 const latest=useRef(controller);latest.current=controller;
 const timer=useRef<number|null>(null);
 const [waiting,setWaiting]=useState(false);
 const cancel=useCallback(()=>{if(timer.current!==null){window.clearTimeout(timer.current);timer.current=null;}setWaiting(false);},[]);
 useEffect(()=>{
  const stopPending=(event:Event)=>{if((event as CustomEvent).detail?.except!==latest.current.iframeRef.current)cancel();};
  window.addEventListener('fc-pause-other-youtube',stopPending);
  return()=>{if(timer.current!==null)window.clearTimeout(timer.current);window.removeEventListener('fc-pause-other-youtube',stopPending);};
 },[cancel]);
 const schedule=useCallback((start:(player:PlaybackController)=>void,seconds?:number)=>{
  cancel();if(latest.current.isPlaying||latest.current.isBuffering)latest.current.pause();pauseOtherAudios(latest.current.iframeRef.current);setWaiting(true);
  // Phone browsers may reject playback if it is deferred beyond the tap handler.
  if(typeof window.matchMedia==='function'&&window.matchMedia('(pointer: coarse)').matches){setWaiting(false);start(latest.current);return;}
  timer.current=window.setTimeout(()=>{timer.current=null;setWaiting(false);start(latest.current);},500);
 },[cancel]);
 const play=useCallback(()=>schedule(player=>player.play()),[schedule]);
 const pause=useCallback(()=>{cancel();latest.current.pause();},[cancel]);
 const togglePlay=useCallback(()=>{if(timer.current!==null||latest.current.isPlaying||latest.current.isBuffering)pause();else play();},[pause,play]);
 const playFromStart=useCallback(()=>schedule(player=>player.playFromStart(),0),[schedule]);
 const seekWithFade=useCallback((seconds:number)=>{if(latest.current.isPlaying){cancel();latest.current.seekWithFade(seconds);}else schedule(player=>player.seekWithFade(seconds),seconds);},[cancel,schedule]);
 return {...controller,isLoading:waiting||controller.isBuffering,isBuffering:waiting||controller.isBuffering,play,pause,togglePlay,playFromStart,seekWithFade};
}
