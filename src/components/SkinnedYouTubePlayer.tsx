import React,{useEffect,useRef} from 'react';
import {CornerDownLeft,Play,Pause,Volume2,VolumeX} from 'lucide-react';
import {useYouTubeWorkPlayer} from '../utils/youtubePlayer';
import {registerNavigationPlayer} from '../utils/navigationAudioFade';
import {PlayerHeading} from './PlayerHeading';
import {ComposerShareLink} from './ComposerShareLink';
import waveforms from '../data/audioWaveforms.json';

/** YouTube transport behind the existing audio-player frame. */
export function SkinnedYouTubePlayer({videoId,title,composerId,id,waveformSource,fallbackDuration,sample=false}:{videoId:string;title:string;composerId:string;id:string;waveformSource:keyof typeof waveforms;fallbackDuration:number;sample?:boolean}){
 const player=useYouTubeWorkPlayer(videoId);
 const latest=useRef(player);latest.current=player;
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>registerNavigationPlayer(()=>latest.current),[]);
 useEffect(()=>{const article=root.current?.closest('article');const layout=sample?'sample-recording-layout':'full-recording-layout';article?.classList.add(layout);return()=>article?.classList.remove(layout);},[sample]);
 const duration=player.duration||fallbackDuration,current=Math.max(0,Math.min(duration,player.currentTime));
 const peaks=waveforms[waveformSource].peaks;
 const time=(n:number)=>Math.floor(n/60)+':'+Math.floor(n%60).toString().padStart(2,'0');
 return <div ref={root} id={id} className="archive-audio-player archive-audio-work-first w-full max-w-md text-left">
  <PlayerHeading title={title} source={composerId} workFirst composerBlockControl={<button type="button" aria-label="Composer index" className="player-composer-return inline-flex items-center text-black cursor-pointer" onClick={()=>window.dispatchEvent(new CustomEvent('fc-composer-index'))}><CornerDownLeft aria-hidden="true" className="archive-audio-back-arrow"/></button>}/>
  <div className="rounded-lg border border-[#b08a36] bg-white p-3">
   <div className="mb-1 flex items-start justify-between gap-2 [&>[data-composer-share]]:mt-0 [&>[data-composer-share]]:text-base"><span className="font-serif text-base leading-5 tracking-wider text-amber-900">{sample?'SAMPLE AUDIO REALISATION':'FULL AUDIO REALISATION'} <span aria-hidden="true">♫</span></span><ComposerShareLink/></div>
   <div className="audio-visualizer audio-static-waveform">
    <svg className="movement-waveform-pattern" viewBox="0 0 1000 52" preserveAspectRatio="none" aria-hidden="true">{peaks.map((peak,i)=>{const h=Math.max(2,peak*38);return <g key={i} fill={current/duration>i/peaks.length?'#a67c37':'#c8bda7'}><rect x={i*1000/peaks.length+2} y={40-h} width={1000/peaks.length-4} height={h} rx="1"/><rect x={i*1000/peaks.length+2} y="43" width={1000/peaks.length-4} height={Math.max(1,h*.2)} rx="1" opacity=".35"/></g>;})}</svg>
    <input type="range" aria-label="Seek using audio waveform" aria-valuetext={time(current)+' of '+time(duration)} min="0" max={duration} step="0.1" value={current} onChange={e=>player.seekDirectTo(Number(e.target.value))}/>
   </div>
   <div className="flex items-center gap-2 h-[42px] rounded-full bg-[#f1f3f4] px-3 text-[#202124]" role="group" aria-label={title+' audio controls'}>
    <button type="button" aria-label={player.isPlaying?'Pause':'Play'} onClick={player.togglePlay} className="shrink-0 cursor-pointer p-1">{player.isPlaying?<Pause size={18} fill="currentColor"/>:<Play size={18} fill="currentColor"/>}</button>
    <span className="text-xs tabular-nums whitespace-nowrap">{time(current)} / {time(duration)}</span>
    <input type="range" aria-label="Audio time scrubber" min="0" max={duration} step="0.1" value={current} onChange={e=>player.seekDirectTo(Number(e.target.value))} className="w-full min-w-0 accent-stone-700"/>
    <button type="button" aria-label={player.isMuted?'Unmute':'Mute'} onClick={player.toggleMute} className="shrink-0 cursor-pointer p-1">{player.isMuted?<VolumeX size={18}/>:<Volume2 size={18}/>}</button>
    <input type="range" aria-label="Volume" min="0" max="100" value={player.isMuted?0:player.volume} onChange={e=>player.setUserVolume(Number(e.target.value))} className="w-12 accent-stone-700"/>
   </div>
   {(player.isBuffering||player.isLoading)&&<p role="status" className="mt-2 text-xs text-amber-900">Loading audio…</p>}
   {player.playbackError&&<p role="alert" className="mt-2 text-sm text-amber-900">{player.playbackError} <button type="button" onClick={player.play} className="underline cursor-pointer">Retry</button></p>}
   <div hidden><iframe ref={player.iframeRef} src={player.iframeSrc} onLoad={player.handleLoad} title={title+' recording'} allow="autoplay; encrypted-media"/></div>
  </div>
 </div>;
}
