import React from 'react';
import type {YouTubeWorkPlayerController} from '../utils/youtubePlayer';
/** Keep YouTube's own play target available on phones, tablets and desktop. */
export function DirectYouTubePlayer({player,title,id}:{player:YouTubeWorkPlayerController;title:string;id?:string}){
 return <div className="direct-youtube-player mt-2 overflow-hidden rounded-md bg-black">
  <iframe id={id} ref={player.iframeRef} src={player.iframeSrc.replace('controls=0','controls=1')} onLoad={player.handleLoad} title={title+' recording'} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="block w-full min-h-[200px] aspect-video border-0"/>
 </div>;
}
