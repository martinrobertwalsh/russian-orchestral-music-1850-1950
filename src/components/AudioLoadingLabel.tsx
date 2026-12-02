import React from 'react';
import {Volume2} from 'lucide-react';
import type {YouTubeWorkPlayerController} from '../utils/youtubePlayer';
export function AudioLoadingLabel({player,speaker=false}:{player:YouTubeWorkPlayerController;speaker?:boolean}){
 if(!speaker)return player.isLoading?<span role="status" className="audio-loading-label shrink-0 text-base font-serif font-normal tracking-wide text-amber-900">LOADING…</span>:null;
 return <span className="audio-work-status relative inline-block w-[7rem] h-6 shrink-0 text-amber-900" style={{flex:'0 0 7rem'}} aria-live="polite">
  <span className={'absolute left-0 right-6 top-0 text-right text-base font-serif font-normal tracking-wide transition-opacity duration-300 motion-reduce:transition-none '+(player.isLoading?'opacity-100':'opacity-0')} aria-hidden={!player.isLoading}><span className={player.isLoading?'audio-loading-label':undefined}>LOADING…</span></span>
  <Volume2 aria-hidden="true" className={'absolute right-0 top-1 w-4 h-4 transition-opacity duration-[3000ms] ease-in-out motion-reduce:transition-none '+(player.isLoading?'opacity-0':'opacity-100')}/>
 </span>;
}
