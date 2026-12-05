import React,{useEffect,useRef,useState} from 'react';

export type MovementWaveform={label:string;start:number;end:number;peaks:readonly number[]};

/** One movement at a time; the waveform fades whenever playback changes movement. */
export function AudioVisualizer({audioRef,peaks,movements=[]}:{audioRef:React.RefObject<HTMLAudioElement|null>;peaks:readonly number[];movements?:readonly MovementWaveform[]}){
 const [position,setPosition]=useState({current:0,duration:0});
 const [shown,setShown]=useState(0),[visible,setVisible]=useState(true);
 const shownRef=useRef(0);
 useEffect(()=>{
  const audio=audioRef.current;if(!audio)return;
  const update=()=>setPosition({current:Number.isFinite(audio.currentTime)?audio.currentTime:0,duration:Number.isFinite(audio.duration)?audio.duration:0});
  const events=['loadedmetadata','durationchange','timeupdate','seeking','seeked','ended','emptied'];
  events.forEach(event=>audio.addEventListener(event,update));update();
  return()=>events.forEach(event=>audio.removeEventListener(event,update));
 },[audioRef]);
 let active=0;for(let i=1;i<movements.length;i++)if(position.current>=movements[i].start)active=i;
 useEffect(()=>{
  if(active===shownRef.current){setVisible(true);return;}
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){shownRef.current=active;setShown(active);setVisible(true);return;}
  setVisible(false);
  const timer=window.setTimeout(()=>{shownRef.current=active;setShown(active);setVisible(true);},350);
  return()=>window.clearTimeout(timer);
 },[active]);
 const movement=movements[shown],start=movement?.start??0,end=movement?.end??position.duration;
 const duration=Math.max(0,end-start),current=Math.max(0,Math.min(duration,position.current-start));
 const progress=duration?current/duration:0,pattern=movement?.peaks??peaks;
 const seconds=(value:number)=>`${Math.floor(value/60)}:${Math.floor(value%60).toString().padStart(2,'0')}`;
 return <div className="audio-visualizer audio-static-waveform" data-waveform-movement={movement?.label}>
  <svg className="movement-waveform-pattern" viewBox="0 0 1000 52" preserveAspectRatio="none" aria-hidden="true" style={{opacity:visible?1:0}}>
   {pattern.map((peak,index)=>{const height=Math.max(2,peak*38),played=progress>index/pattern.length;return <g key={index} fill={played?'#a67c37':'#c8bda7'}><rect x={index*1000/pattern.length+2} y={40-height} width={Math.max(2,1000/pattern.length-4)} height={height} rx="1"/><rect x={index*1000/pattern.length+2} y="43" width={Math.max(2,1000/pattern.length-4)} height={Math.max(1,height*.2)} rx="1" opacity=".35"/></g>;})}
  </svg>
  <input type="range" aria-label="Seek using audio waveform" aria-valuetext={`${movement?movement.label+': ':''}${seconds(current)} of ${seconds(duration)}`} min={0} max={duration||1} step={.1} value={current} disabled={!position.duration} onChange={event=>{if(audioRef.current&&duration)audioRef.current.currentTime=movement?Math.min(end-.01,start+Number(event.target.value)):Number(event.target.value);}}/>
 </div>;
}
