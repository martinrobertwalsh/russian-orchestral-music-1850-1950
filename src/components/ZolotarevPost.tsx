import {ScoreSnippetTrigger} from './ScoreSnippetTrigger';
import React from 'react';
import {ArchiveAudioPlayer} from './ArchiveAudioPlayer';
import {ReadOnPopup} from './ReadOnPopup';
import {useArchiveWorkPlayer} from '../utils/useArchiveWorkPlayer';

export function ZolotarevPost({onBack}:{onBack:()=>void}) {
  const player = useArchiveWorkPlayer();
  return <article id="zolotarev-post" className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8">
    <div className="max-w-4xl mx-auto">
      <ArchiveAudioPlayer title="Ouverture Fantasie (1907)" src="https://archive.org/download/zolotarev-ouverture-fantasie/Zolotarev%20Ouverture%20Fantasie.mp3" audioRef={player.audioRef} id="zolotarev-ouverture-fantasie-audio-player" showBack/>
      <ReadOnPopup id="zolotarev">
        <h1 className="font-serif text-3xl mb-4">Vasily Zolotarev (1872–1964)</h1>
        <div className="font-serif text-lg sm:text-xl leading-relaxed">
          <p>Vasily Zolotarev (1872–1964) was a Russian composer and teacher.</p>
        </div>
        <p data-work-about={0} className="font-serif text-lg sm:text-xl">Listen to a complete audio realisation of <strong className="audio-work-reference">Ouverture Fantasie</strong> (1907).</p>
        <ScoreSnippetTrigger
          src={import.meta.env.BASE_URL+'assets/zolotarev-ouverture-fantasie-score.png'}
          alt="Excerpt from Zolotarev’s Ouverture Fantasie showing the Lento marking"
          modalTitle="Ouverture Fantasie (1907)"
          modalSubtitle="Score excerpt"
        />
      </ReadOnPopup>
    </div>
  </article>;
}
