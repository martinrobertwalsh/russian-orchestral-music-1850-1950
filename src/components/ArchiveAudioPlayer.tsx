import {PlayerHeading} from './PlayerHeading';
import React,{useEffect,useRef,useState} from 'react';
import {Volume2} from 'lucide-react';
import {pauseOtherAudios} from '../utils/audioFade';
import {registerNavigationPlayer} from '../utils/navigationAudioFade';
import {ComposerShareLink} from './ComposerShareLink';

/** Direct Internet Archive audio, with native controls and the site's exit fade. */
export function ArchiveAudioPlayer({className='',title,src,movements=[],showBack=false,sample=false,audioRef,id}:{className?:string;title:string;src:string;movements?:Array<{label:string;time:number}>;showBack?:boolean;sample?:boolean;audioRef?:React.RefObject<HTMLAudioElement|null>;id?:string}){
 const ownAudio=useRef<HTMLAudioElement>(null);const audio=audioRef??ownAudio;
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{const article=root.current?.closest('article');const layout=sample?'sample-recording-layout':'full-recording-layout';article?.classList.add(layout);return()=>article?.classList.remove(layout);},[sample]);
 const [loading,setLoading]=useState(false),[error,setError]=useState('');
 useEffect(()=>{if(!loading)return;const timer=window.setTimeout(()=>{audio.current?.pause();setLoading(false);setError('Loading is taking too long. Please try again.');},20000);return()=>window.clearTimeout(timer);},[loading]);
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
 const toggle=()=>{if(audio.current&&!audio.current.paused)audio.current.pause();else start();};
 return <div ref={root} id={id} className={`archive-audio-player w-full max-w-md text-left ${className}`}>
  {showBack&&<><button type="button" aria-label="Composer index" className="player-composer-return inline-flex items-center gap-3 font-serif text-black cursor-pointer" onClick={()=>window.dispatchEvent(new CustomEvent('fc-composer-index'))}><span aria-hidden="true" className="composer-index-symbol">𝄞 <span className="composer-index-arrow">←</span></span><span>Composer index</span></button><ComposerShareLink/></>}
  <PlayerHeading title={title} source={src}/>
  <div onClick={event=>{
        if(event.target instanceof Element && !event.target.closest('audio, button, a, input, select, textarea, label, [role="button"], [role="slider"]')){
          toggle();
        }
      }} className="cursor-pointer rounded-lg border border-[#b08a36] bg-white p-3">
   <div className="font-serif text-base leading-5 tracking-wider text-amber-900 mb-1">AUDIO REALISATION ♫</div>
   <button type="button" onClick={toggle} className="w-full flex items-center justify-between gap-3 rounded border border-stone-300 bg-[#FAF8F5] px-2 py-1 text-left font-serif text-lg leading-6 cursor-pointer" aria-label={`Play or pause ${title}`}>
    <span>{title}</span><span className="flex items-center gap-2 shrink-0"><span role="status" className="text-xs text-amber-900">{loading?'LOADING…':''}</span><Volume2 size={18}/></span>
   </button>
   <audio ref={audio} src={src} preload="metadata" controls aria-label={title} className="block w-full h-[42px] mt-1.5" onPlay={()=>pauseOtherAudios(audio.current)} onPlaying={()=>setLoading(false)} onWaiting={()=>setLoading(true)} onPause={()=>setLoading(false)} onEnded={()=>setLoading(false)} onError={()=>{setLoading(false);setError('Recording unavailable. Please try again shortly.');}}/>
   {sample&&<p className="mt-2 font-serif text-sm tracking-wider text-amber-900">SAMPLE ONLY</p>}
   {error&&<p role="alert" className="mt-2 text-sm text-amber-900">{error} <button type="button" onClick={toggle} className="underline cursor-pointer">Retry</button></p>}
  </div>
  {movements.length>0&&<div className="mt-4 flex flex-wrap gap-2">{movements.map(movement=><button key={movement.label} type="button" className="border border-stone-300 rounded bg-white px-3 py-1.5 font-serif text-sm cursor-pointer hover:bg-amber-50" onClick={()=>{if(audio.current){audio.current.currentTime=movement.time;start();}}}>{movement.label}</button>)}</div>}
 </div>;
}
