import React,{useEffect,useState} from 'react';

/** Fixed peaks from the recording, with a seekable played/unplayed colour split. */
export function AudioVisualizer({audioRef,peaks}:{audioRef:React.RefObject<HTMLAudioElement|null>;peaks:readonly number[]}){
 const [position,setPosition]=useState({current:0,duration:0});
 useEffect(()=>{
  const audio=audioRef.current;if(!audio)return;
  const update=()=>setPosition({current:Number.isFinite(audio.currentTime)?audio.currentTime:0,duration:Number.isFinite(audio.duration)?audio.duration:0});
  const events=['loadedmetadata','durationchange','timeupdate','seeked','ended','emptied'];
  events.forEach(event=>audio.addEventListener(event,update));update();
  return()=>events.forEach(event=>audio.removeEventListener(event,update));
 },[audioRef]);
 const progress=position.duration?position.current/position.duration:0;
 const seconds=(value:number)=>`${Math.floor(value/60)}:${Math.floor(value%60).toString().padStart(2,'0')}`;
 return <div className="audio-visualizer audio-static-waveform">
  <svg viewBox="0 0 1000 52" preserveAspectRatio="none" aria-hidden="true">
   {peaks.map((peak,index)=>{const height=Math.max(2,peak*38),played=progress>index/peaks.length;return <g key={index} fill={played?'#a67c37':'#c8bda7'}><rect x={index*1000/peaks.length+2} y={40-height} width={Math.max(2,1000/peaks.length-4)} height={height} rx="1"/><rect x={index*1000/peaks.length+2} y="43" width={Math.max(2,1000/peaks.length-4)} height={Math.max(1,height*.2)} rx="1" opacity=".35"/></g>;})}
  </svg>
  <input type="range" aria-label="Seek using audio waveform" aria-valuetext={`${seconds(position.current)} of ${seconds(position.duration)}`} min={0} max={position.duration||1} step={.1} value={Math.min(position.current,position.duration||0)} disabled={!position.duration} onChange={event=>{if(audioRef.current&&position.duration)audioRef.current.currentTime=Number(event.target.value);}}/>
 </div>;
}
