import {CompactRecordingPage} from './CompactRecordingPage';
import React, {useRef} from 'react';
import {ArrowLeft, X} from 'lucide-react';
import {FramedYouTubePlayer} from './FramedYouTubePlayer';
import {useYouTubeWorkPlayer} from '../utils/youtubePlayer';
export function CompactSamplePost({name,dates,work,workDate,videoId,onBack,scoreNote}:{name:string;dates:string;work:string;workDate?:string;videoId:string;scoreNote?:string;onBack?:()=>void}){
 const player=useYouTubeWorkPlayer(videoId);
 const noteDialog=useRef<HTMLDialogElement>(null);
 return <CompactRecordingPage><article className="w-full bg-[#FAF8F5] py-12 px-4 sm:px-6 lg:px-8"><div className="max-w-4xl mx-auto text-center"><header className="mb-3 pb-3 border-b border-stone-200"><h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold">{name} ({dates})</h1></header><h2 className="font-serif text-2xl sm:text-3xl font-bold mb-6">{work}{workDate&&` (${workDate})`}</h2>{scoreNote&&<div data-work-about={0} className="mb-6"><button type="button" onClick={()=>noteDialog.current?.showModal()} className="font-serif text-base text-amber-900 underline underline-offset-4 hover:text-amber-950 cursor-pointer">Note inside score</button><dialog ref={noteDialog} aria-labelledby="score-note-title" className="m-auto w-[calc(100%-2rem)] max-w-xl max-h-[85vh] overflow-y-auto p-0 bg-[#FAF8F5] text-stone-900 border-2 border-stone-300 rounded-lg shadow-2xl backdrop:bg-stone-950/75" onClick={event=>{if(event.target===event.currentTarget){const bounds=event.currentTarget.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)noteDialog.current?.close();}}}><div className="px-6 py-4 border-b border-stone-200 bg-white/80 flex items-center justify-between gap-4"><h3 id="score-note-title" className="font-serif text-2xl font-bold text-amber-900">Note inside score</h3><button type="button" autoFocus aria-label="Close score note" onClick={()=>noteDialog.current?.close()} className="p-1.5 rounded text-stone-600 hover:text-amber-800 cursor-pointer"><X className="w-5 h-5"/></button></div><blockquote className="p-6 sm:p-8 text-left"><p className="font-serif text-base sm:text-lg font-semibold mb-3">Note from inside the score:</p><p className="font-serif text-base sm:text-lg italic leading-relaxed">{scoreNote}</p></blockquote></dialog></div>}<FramedYouTubePlayer player={player} iframeId={`sample-${videoId}`} title={`${name} — ${work}`} caption={null} className="max-w-[25.2rem] mx-auto mt-4" aspectClassName="aspect-square"/>{onBack&&<button type="button" onClick={onBack} className="mt-10 inline-flex items-center gap-2 px-5 py-2.5 bg-stone-900 text-stone-100 rounded-lg font-serif text-sm font-semibold cursor-pointer"><ArrowLeft className="w-4 h-4 text-amber-300"/>Back to Samples</button>}</div></article></CompactRecordingPage>;
}





