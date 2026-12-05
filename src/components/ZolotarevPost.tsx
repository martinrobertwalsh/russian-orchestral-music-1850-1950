import {ScoreSnippetTrigger} from './ScoreSnippetTrigger';
import {ConservatoryPhotoLink} from './ConservatoryPhotoLink';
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
        <div className="space-y-4 font-serif text-lg leading-relaxed sm:text-xl">
          <p>Vasily Andreyevich Zolotarev was born in Taganrog and received his early musical training at the Imperial Court Chapel in St Petersburg. He studied composition with Mily Balakirev and then with Nikolai Rimsky-Korsakov at the <ConservatoryPhotoLink/>, graduating in 1900. His graduation cantata, <em>Paradise and the Peri</em>, earned him the Rubinstein Prize.</p>
          <p>Teaching took him from the Moscow Conservatory to posts in Krasnodar, Odesa and Kyiv. He taught composition at the Minsk Conservatory from 1933 to 1941, where his pupils included Mieczysław Weinberg. Zolotarev died in Moscow in 1964.</p>
          <p>His music ranges from symphonies and string quartets to songs and works for the stage, including the opera <em>The Decembrists</em> and the ballet <em>Prince Lake</em>. While working in Ukraine he also arranged Ukrainian folk songs and wrote a cantata based on texts by Taras Shevchenko.</p>
        </div>
        <section data-work-about={0} className="space-y-4 font-serif text-lg leading-relaxed sm:text-xl">
          <h3 className="font-serif text-3xl font-semibold leading-tight text-black">Ouverture Fantasie (1907)</h3>
          <p><strong>Single movement:</strong> Largo opening.</p>
          <h4 className="font-semibold text-amber-900">Work notes</h4>
          <p>The orchestral score was published in 1907 as <em>Ouverture-Fantaisie</em>, Op. 22. It gives the composer’s name as B. Zolotareff, the spelling visible in the score snippet. The overture belongs to his early orchestral output, alongside the earlier <em>Fête villageoise</em> and <em>Rhapsodie hébraïque</em>.</p>
          <h4 className="font-semibold text-amber-900">Orchestration</h4>
          <p>The quiet opening builds its sonority in layers. The horns sustain a soft foundation while the bassoons and clarinets enter with short, staggered phrases. The upper woodwinds and heavier brass have rests on the opening page, leaving the darker colours of the orchestra exposed.</p>
        </section>
        <ScoreSnippetTrigger
          src={import.meta.env.BASE_URL+'assets/zolotarev-ouverture-fantasie-opening.png?v=2'}
          alt="Opening two-page score spread of Ouverture Fantasie, marked Largo"
          modalTitle="Ouverture Fantasie (1907)"
          modalSubtitle="Score excerpt"
        />
      </ReadOnPopup>
    </div>
  </article>;
}
