import React from 'react';
import type {YouTubeWorkPlayerController} from '../utils/youtubePlayer';
export function AudioLoadingLabel({player}:{player:YouTubeWorkPlayerController}){
 return player.isLoading?<span role="status" className="audio-loading-label shrink-0 text-xs font-serif font-normal text-amber-900">Loading…</span>:null;
}
