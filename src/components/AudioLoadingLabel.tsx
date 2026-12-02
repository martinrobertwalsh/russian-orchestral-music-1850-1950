import React from 'react';
import type {YouTubeWorkPlayerController} from '../utils/youtubePlayer';
export function AudioLoadingLabel({player}:{player:YouTubeWorkPlayerController}){
 return player.isLoading?<span role="status" className="audio-loading-label shrink-0 text-base font-serif font-normal tracking-wide text-amber-900">LOADING…</span>:null;
}
