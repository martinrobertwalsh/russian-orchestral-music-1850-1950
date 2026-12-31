import {proxyArchiveAudio} from '../utils/audioProxy';
import audioWaveforms from '../data/audioWaveforms.json';
import {AudioVisualizer,type MovementWaveform} from './AudioVisualizer';
import {CornerDownLeft,Play,Pause} from 'lucide-react';
import {withoutSymphonyKey} from '../utils/symphonyTitle.mjs';
import {PlayerHeading} from './PlayerHeading';
import React,{useEffect,useRef,useState} from 'react';
import {pauseOtherAudios,seekDirect} from '../utils/audioFade';
import {registerNavigationPlayer} from '../utils/navigationAudioFade';
import {ComposerShareLink} from './ComposerShareLink';

/** Direct Internet Archive audio, with native controls and the site's exit fade. */
export function ArchiveAudioPlayer({className='',reserveLoadingSpace=true,title,src,movements=[],showBack=false,sample=false,visualizer=true,visualizerPeaks=[],audioLabel,audioRef,id}:{reserveLoadingSpace?:boolean;className?:string;title:string;src:string;movements?:Array<{label:string;time:number}>;showBack?:boolean;sample?:boolean;visualizer?:boolean;visualizerPeaks?:readonly number[];audioLabel?:string;audioRef?:React.RefObject<HTMLAudioElement|null>;id?:string}){
 const ownAudio=useRef<HTMLAudioElement>(null);const audio=audioRef??ownAudio;
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{const article=root.current?.closest('article');const layout=sample?'sample-recording-layout':'full-recording-layout';article?.classList.add(layout);return()=>article?.classList.remove(layout);},[sample]);
 const [loading,setLoading]=useState(false),[error,setError]=useState('');
 const [metadataLoading,setMetadataLoading]=useState(true);
 useEffect(()=>{setMetadataLoading((audio.current?.readyState??0)<1);},[src,audio]);
 const showLoading=metadataLoading||loading;
 useEffect(()=>{if(!loading)return;const timer=window.setTimeout(()=>{setError('Still loading. You can wait or retry this movement.');},20000);return()=>window.clearTimeout(timer);},[loading]);
 useEffect(()=>registerNavigationPlayer(()=>({
  isPlaying:!!audio.current&&!audio.current.paused,
  isBuffering:false,isMuted:audio.current?.muted??false,
  volume:(audio.current?.volume??1)*100,
  pause:()=>audio.current?.pause(),
  setUserVolume:value=>{if(audio.current)audio.current.volume=Math.max(0,Math.min(1,value/100));}
 })),[]);
 const start=()=>{
  const element=audio.current;if(!element)return;
  setError('');setLoading(true);pauseOtherAudios(element);
  if(element.error)element.load();
  element.play().catch(()=>{setLoading(false);setError('Playback could not start. Please try again.');});
 };
 // Restart a stalled request at the selected movement, including after a media error.
 const retry=()=>{
  const element=audio.current;if(!element)return;
  const position=element.currentTime;
  setError('');setLoading(true);
  element.load();
  seekDirect(element,position);
 };
 const movementWaveforms=(audioWaveforms as Record<string,{movements?:MovementWaveform[]}>)[src.split('?')[0]]?.movements;
 const hasMultipleMovements=movements.length>1||(movementWaveforms?.length??0)>1;
 const playAll=()=>{
  const element=audio.current;if(!element)return;
  setError('');setLoading(element.readyState<3);
  seekDirect(element,0);
 };
 const waveformPeaks=visualizerPeaks.length?visualizerPeaks:(audioWaveforms as Record<string,{peaks:number[]}>)[src.split('?')[0]]?.peaks??[];
 const label=withoutSymphonyKey(audioLabel??title.replace(/^.*? — /,'').replace(/\s*\([^()]*(?:\b(?:18|19|20)\d{2}\b|undated)[^()]*\)\s*$/i,''));
 const returnButton=showBack&&<button type="button" aria-label="Composer index" className="player-composer-return inline-flex items-center text-black cursor-pointer" onClick={()=>window.dispatchEvent(new CustomEvent('fc-composer-index'))}><CornerDownLeft aria-hidden="true" className="archive-audio-back-arrow"/></button>;
 return <div ref={root} id={id} className={`archive-audio-player archive-audio-work-first w-full max-w-md text-left ${className}`}>
  <PlayerHeading title={title} source={src} workFirst composerBlockControl={returnButton}/>
  <div className="rounded-lg border border-[#b08a36] bg-white p-3" style={reserveLoadingSpace?{minHeight:182}:undefined}>
   <div className="mb-1 flex items-start justify-between gap-2 [&>[data-composer-share]]:mt-0 [&>[data-composer-share]]:text-base">
    <span className="font-serif text-sm leading-5 tracking-wider text-stone-500">{sample?'SAMPLE AUDIO REALISATION':'FULL AUDIO REALISATION'} <span aria-hidden="true">♫</span></span>

    {showBack&&<ComposerShareLink/>}
   </div>
   {visualizer&&waveformPeaks.length?<AudioVisualizer key={src} audioRef={audio} peaks={waveformPeaks} movements={movementWaveforms}/>:<div data-recording-kind={sample?'sample':'full'} className="mb-1.5 rounded border border-stone-300 bg-[#faf8f5] px-2 py-0.5 font-serif text-lg leading-7">{sample?'SAMPLE':'FULL WORK'}</div>}
   <div className="relative h-[42px]">
   <audio ref={audio} src={proxyArchiveAudio(src)} preload="metadata" controls aria-label={label} className={"block w-full h-[42px]"+(showLoading?' [@media(pointer:coarse)]:opacity-0 [@media(pointer:coarse)]:pointer-events-none':'')} onLoadStart={()=>setMetadataLoading(true)} onLoadedMetadata={()=>setMetadataLoading(false)} onCanPlay={()=>{setMetadataLoading(false);setLoading(false);}} onPlay={()=>{pauseOtherAudios(audio.current);setLoading((audio.current?.readyState??0)<3);}} onPlaying={()=>{setError('');setLoading(false);}} onWaiting={()=>setLoading(true)} onSeeking={()=>{setError('');setLoading(true);}} onSeeked={()=>{if((audio.current?.readyState??0)>=3)setLoading(false);}} onPause={()=>setLoading(false)} onEnded={()=>setLoading(false)} onError={()=>{setMetadataLoading(false);setLoading(false);setError('Recording unavailable. Please try again shortly.');}}/>
   {showLoading&&<div className="absolute inset-0 hidden [@media(pointer:coarse)]:flex items-center gap-3 rounded-full bg-[#f1f3f4] px-4 text-stone-800">
    <button type="button" aria-label={audio.current&&!audio.current.paused?'Pause':'Play'} onClick={()=>{if(audio.current&&!audio.current.paused)audio.current.pause();else start();}} className="shrink-0 p-1 cursor-pointer">{audio.current&&!audio.current.paused?<Pause size={18} fill="currentColor"/>:<Play size={18} fill="currentColor"/>}</button>
    <span role="status" className="audio-loading-label text-sm text-amber-900">Loading audio…</span>
   </div>}
   </div>
   {(showLoading||reserveLoadingSpace)&&<p role={showLoading?"status":undefined} aria-hidden={!showLoading} className={"mt-2 h-4 text-xs text-amber-900"+(reserveLoadingSpace?"":" [@media(pointer:coarse)]:hidden")+(showLoading?" audio-loading-label":" invisible")}>Loading audio…</p>}
   {error&&<p role="alert" className="mt-2 text-sm text-amber-900">{error} <button type="button" onClick={retry} className="underline cursor-pointer">Retry</button></p>}
  </div>
  {(movements.length>0||hasMultipleMovements)&&<div className="recording-movement-buttons mt-4 flex flex-wrap justify-center gap-2">{hasMultipleMovements&&<button type="button" className="recording-play-all border border-stone-300 rounded bg-white px-3 py-1.5 font-serif text-sm cursor-pointer hover:bg-amber-50" onClick={playAll} aria-label={`Play all movements of ${label}`} title="Play all movements from the beginning">PLAY ALL</button>}{movements.map(movement=><button key={movement.label} type="button" className="border border-stone-300 rounded bg-white px-3 py-1.5 font-serif text-sm cursor-pointer hover:bg-amber-50" onClick={()=>{setError('');setLoading(true);seekDirect(audio.current,movement.time);}}>{movement.label}</button>)}</div>}
 </div>;
}
