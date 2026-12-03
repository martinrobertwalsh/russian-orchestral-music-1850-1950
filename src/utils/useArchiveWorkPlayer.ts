import {useEffect,useRef,useState} from 'react';
import {cancelAudioFade,seekDirect,seekWithFadeIn} from './audioFade';

/** Share one native audio element between the player, movement links and notes. */
export function useArchiveWorkPlayer(){
 const audioRef=useRef<HTMLAudioElement>(null);const [isPlaying,setIsPlaying]=useState(false);
 useEffect(()=>{const audio=audioRef.current;if(!audio)return;const playing=()=>setIsPlaying(true),paused=()=>setIsPlaying(false);audio.addEventListener('playing',playing);audio.addEventListener('pause',paused);audio.addEventListener('ended',paused);return()=>{cancelAudioFade(audio);audio.pause();audio.removeEventListener('playing',playing);audio.removeEventListener('pause',paused);audio.removeEventListener('ended',paused);};},[]);
 return {audioRef,isPlaying,playFromStart:()=>seekDirect(audioRef.current,0),seekWithFade:(seconds:number)=>seekWithFadeIn(audioRef.current,seconds),togglePlay:()=>{const audio=audioRef.current;if(!audio)return;if(audio.paused)seekDirect(audio,audio.currentTime);else audio.pause();}};
}
