import React from 'react';
import {Volume2} from 'lucide-react';
import type {YouTubeWorkPlayerController} from '../utils/youtubePlayer';
export function AudioLoadingLabel({player,speaker=false}:{player:YouTubeWorkPlayerController;speaker?:boolean}){
 if(!speaker)return player.isLoading?<span role="status" className="audio-loading-label shrink-0 text-base font-serif font-normal tracking-wide text-amber-900">LOADING…</span>:null;
 return <span className="audio-work-status relative inline-grid w-[5.5rem] h-6 shrink-0 items-center justify-items-end text-amber-900" aria-live="polite">
  <span className={'col-start-1 row-start-1 text-base font-serif font-normal tracking-wide transition-opacity duration-300 motion-reduce:transition-none '+(player.isLoading?'opacity-100':'opacity-0')} aria-hidden={!player.isLoading}><span className={player.isLoading?'audio-loading-label':undefined}>{player.isLoading?'LOADING…':''}</span></span>
  <Volume2 aria-hidden="true" className={'col-start-1 row-start-1 w-4 h-4 transition-opacity duration-300 motion-reduce:transition-none '+(player.isLoading?'opacity-0':'opacity-100')}/>
 </span>;
}
