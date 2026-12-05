import {ScoreSnippetTrigger} from './ScoreSnippetTrigger';
import React from 'react';
import {ArchiveAudioPlayer} from './ArchiveAudioPlayer';
import {ReadOnPopup} from './ReadOnPopup';
import {useArchiveWorkPlayer} from '../utils/useArchiveWorkPlayer';
export function VasilenkoPost({onBack}:{onBack:()=>void}){
 const player=useArchiveWorkPlayer();
 return <article id="vasilenko-post" className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8"><div className="max-w-4xl mx-auto">
 <ArchiveAudioPlayer title="Symphony No. 1 (1906)" src="https://archive.org/download/vasilenko-symphony-no-1-sample/Vasilenko%20Symphony%20No%201%20sample.mp3?v=4m15-fade3" audioRef={player.audioRef} id="vasilenko-symphony-1-sample-player" showBack sample/>
 <ReadOnPopup id="vasilenko">
 <h1 className="font-serif text-3xl mb-4">Sergei Vasilenko (1872–1956)</h1>
 <div className="space-y-4 font-serif text-lg leading-relaxed sm:text-xl">
 <p>Sergei Nikiforovich Vasilenko was a Russian composer, conductor and teacher, born in Moscow in 1872. He studied law before completing his musical training at the Moscow Conservatory in 1901, where his teachers included Sergei Taneyev, Mikhail Ippolitov-Ivanov and Vasily Safonov.</p>
 <p>After conducting in Moscow’s private opera, he taught composition and orchestration at the Conservatory from 1906, with an interruption during the Second World War. His public Historical Concerts, organised between 1907 and 1917, reflected his interest in making music accessible to a wider audience. He died in Moscow in 1956.</p>
 </div>
 <section data-work-about={0} className="space-y-4 font-serif text-lg leading-relaxed sm:text-xl">
 <h3 className="font-serif text-3xl font-semibold">Symphony No. 1 (1906)</h3>
 <p><strong>Symphony No. 1</strong> belongs to Vasilenko’s early orchestral output. Written in 1904–1906, it draws on the old Russian chant tradition he studied with Stepan Smolensky. It reflects a strand of his work rooted in Russian musical history, before his later exploration of musical cultures further afield.</p>
 <p>This recording presents a sample from the symphony, realised from the score using Sibelius and NotePerformer. It is an excerpt rather than the complete work.</p>
 </section>
 <ScoreSnippetTrigger src={import.meta.env.BASE_URL+'assets/vasilenko-symphony-1-opening-page.webp'} alt="Opening score page of Vasilenko’s First Symphony, marked Molto sostenuto" modalTitle="Symphony No. 1 (1906)" modalSubtitle="Opening score page — Molto sostenuto"/>
 </ReadOnPopup></div></article>;
}
