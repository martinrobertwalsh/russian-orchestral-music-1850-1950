import {ArchiveAudioPlayer} from './ArchiveAudioPlayer';
import migratedSampleAudio from '../data/migratedSampleAudio.json';
import {CornerDownLeft} from 'lucide-react';
import {withoutSymphonyKey} from '../utils/symphonyTitle.mjs';
import {PlayerHeading} from './PlayerHeading';
import {registerNavigationPlayer} from '../utils/navigationAudioFade';
import {AudioLoadingLabel} from './AudioLoadingLabel';
import {ComposerShareLink} from './ComposerShareLink';
import {FullRecordingCover} from './FullRecordingCover';
import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  Volume1,
  VolumeX,
  Loader2,
} from 'lucide-react';
import { YouTubeWorkPlayerController } from '../utils/youtubePlayer';

export interface PlayerTitleCard {
  portraitSrc: string;
  portraitAlt: string;
  kicker?: string;
  composerName: string;
  dates: string;
  workTitle: string;
  workSubtitle?: string;
  footerText?: string;
}

interface FramedYouTubePlayerProps {
  player: YouTubeWorkPlayerController;
  iframeId: string;
  title: string;
  caption: React.ReactNode;
  className?: string;
  aspectClassName?: string;
  titleCard?: PlayerTitleCard;
}

// Exact bounding boxes around the composer portrait inside each 16:9 YouTube thumbnail
const THUMBNAIL_PORTRAIT_CLASSES: Record<string, string> = {
  bMRjgkb7tpM: 'left-[11.55%] top-[16.55%] w-[25.55%] h-[66.9%]', // Walter Macfarren — Symphony in Bb
  YaoSnd5XOdY: 'left-[11.6%] top-[19.6%] w-[25.8%] h-[60.8%]',    // William Henry Speer — Rhapsody in Eb
  oLGJG2fb7fw: 'left-[11.6%] top-[19.6%] w-[25.8%] h-[60.8%]',    // William Henry Speer — Nocturne for strings
  '-6HZxgXJLDI': 'left-[11.55%] top-[27.25%] w-[25.8%] h-[45.65%]', // Percy Pitt — Coronation March
  '40F3rR1Oa3g': 'left-[11.6%] top-[27.25%] w-[25.8%] h-[45.5%]',  // Tobias Matthay — In May
};

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const totalSecs = Math.floor(seconds);
  const mins = Math.floor(totalSecs / 60);
  const secs = totalSecs % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

const LegacyYouTubePlayer: React.FC<FramedYouTubePlayerProps> = ({
  player,
  iframeId,
  title,
  caption,
  className = 'max-w-md mx-auto mt-4',
  aspectClassName = 'aspect-video',
  titleCard,
}) => {
  const isSample = aspectClassName.includes('square');
  const latestPlayer=React.useRef(player);latestPlayer.current=player;
  useEffect(()=>registerNavigationPlayer(()=>latestPlayer.current),[]);
  const returnToList=()=>window.dispatchEvent(new CustomEvent('fc-composer-index'));
  useEffect(()=>{const iframe=player.iframeRef.current;const article=iframe?.closest('article');if(!iframe||!article)return;const headings=Array.from(article.querySelectorAll('h2')).filter(h=>Boolean(h.compareDocumentPosition(iframe)&Node.DOCUMENT_POSITION_FOLLOWING));const heading=headings.at(-1);heading?.classList.add('player-work-heading');return()=>heading?.classList.remove('player-work-heading');},[player.iframeRef,title]);
  useEffect(()=>{const article=player.iframeRef.current?.closest('article');const layout=isSample?'sample-recording-layout':'full-recording-layout';article?.classList.add(layout);return()=>article?.classList.remove(layout);},[isSample,player.iframeRef]);
  const [thumbQuality, setThumbQuality] = useState<'maxresdefault' | 'hqdefault'>('maxresdefault');

  useEffect(() => {
    setThumbQuality('maxresdefault');
  }, [player.videoId]);

  const thumbnailUrl = `https://i.ytimg.com/vi/${player.videoId}/${thumbQuality}.jpg`;
  const effectiveDuration = player.duration > 0 ? player.duration : 0;
  const clampedCurrent = effectiveDuration > 0
    ? Math.min(player.currentTime, effectiveDuration)
    : player.currentTime;

  const portraitFrameClasses = THUMBNAIL_PORTRAIT_CLASSES[player.videoId];

  const renderTitleCard = () => {
    if (!titleCard) return null;
    return (
      <div className="relative w-full h-full bg-[#190F0C] select-none overflow-hidden">
        {/* Fine Gold Inset Border */}
        <div className="absolute inset-[4.5%] border border-[#8A6D42]/75 flex items-center px-[4.5%] py-[4%] gap-[4%]">
          {/* Left Composer Portrait */}
          <div className="h-[82%] aspect-[3/4] shrink-0 border-2 border-[#765B37] bg-stone-900 overflow-hidden shadow-md">
            <img
              src={titleCard.portraitSrc}
              alt={titleCard.portraitAlt}
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Right Moderately Enlarged Gold Typography */}
          <div className="flex-1 min-w-0 flex flex-col items-center justify-center text-center font-serif">
            {titleCard.kicker && (
              <span className="text-[8.5px] sm:text-[10px] tracking-[0.16em] uppercase text-[#DEC182]/90 leading-none mb-1.5 sm:mb-2">
                {titleCard.kicker}
              </span>
            )}
            <div className="text-[15px] sm:text-[19px] font-semibold text-[#EAD093] leading-[1.15] tracking-tight">
              {titleCard.composerName}
            </div>
            <div className="text-[11px] sm:text-[13px] text-[#DEC182] leading-tight mt-0.5">
              {titleCard.dates}
            </div>
            <div className="text-[14px] sm:text-[17.5px] font-semibold text-[#EAD093] leading-[1.15] mt-1.5 sm:mt-2">
              {titleCard.workTitle}
            </div>
            {titleCard.workSubtitle && (
              <div className="text-[11px] sm:text-[13.5px] text-[#DEC182] leading-tight mt-0.5">
                {titleCard.workSubtitle}
              </div>
            )}
            <div className="w-10 sm:w-14 h-px bg-[#8A6D42]/80 my-1.5 sm:my-2" />
            {titleCard.footerText && (
              <div className="text-[9px] sm:text-[11px] text-[#DEC182]/90 leading-none">
                {titleCard.footerText}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div id={`${iframeId}-container`} className={`archive-audio-work-first ${className} ${isSample ? 'sample-recording-player' : 'full-recording-player'} scroll-mt-20`}>
      <PlayerHeading title={title} caption={caption} workFirst composerBlockControl={<button type="button" aria-label="Composer index" title="Composer index" onClick={returnToList} className="player-composer-return inline-flex items-center justify-start gap-5 text-black hover:text-black font-serif cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-800"><CornerDownLeft aria-hidden="true" className="archive-audio-back-arrow"/></button>}/>
      <AudioLoadingLabel player={player}/>
      {player.playbackError&&<div role="alert" className="mb-2 text-sm text-amber-900">{player.playbackError} <button type="button" onClick={player.play} className="underline font-semibold cursor-pointer">Retry</button></div>}
      <div className="rounded-lg border border-[#b08a36] bg-white p-3">
        <div className="mb-1 flex items-start justify-between gap-2 [&>[data-composer-share]]:mt-0 [&>[data-composer-share]]:text-base">
    <span className="font-serif text-base leading-5 tracking-wider text-amber-900">{isSample?'SAMPLE AUDIO REALISATION':'FULL AUDIO REALISATION'} <span aria-hidden="true">♫</span></span>

          <ComposerShareLink/>
        </div>
        <div data-recording-kind={isSample?'sample':'full'} className="mb-1.5 rounded border border-stone-300 bg-[#faf8f5] px-2 py-0.5 font-serif text-lg leading-7">{isSample?'SAMPLE':'FULL WORK'}</div>
        {/* Recording cover and video viewport */}
        <div hidden className={`recording-video-viewport relative w-full h-[120px] overflow-hidden rounded bg-stone-950 select-none`}>
          <iframe
            ref={player.iframeRef}
            id={iframeId}
            src={player.iframeSrc || undefined}
            onLoad={player.handleLoad}
            title={withoutSymphonyKey(title)}
            tabIndex={-1}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute left-0 -top-[72px] w-full h-[calc(100%+144px)] border-0 pointer-events-none"
          />

          {/* Transparent click-shield (or crisp custom dark-brown title card) while playing */}
          {!player.isCoverVisible && (
            <button
              type="button"
              onClick={player.togglePlay}
              className="absolute inset-0 z-10 w-full h-full cursor-pointer bg-transparent focus-visible:outline-none text-left"
              title="Click to pause"
              aria-label={`Pause ${withoutSymphonyKey(title)}`}
            >

            </button>
          )}

          {/* Clean Archival Cover whenever unstarted or paused — completely hides YouTube's "More videos" overlay */}
          {!player.isCoverVisible && <div className="absolute inset-0 z-20 pointer-events-none"><FullRecordingCover caption={caption} title={withoutSymphonyKey(title)} details={titleCard} sample={aspectClassName.includes('square')}/></div>}
          {player.isCoverVisible && (
            <button
              type="button"
              onClick={player.togglePlay}
              className="absolute inset-0 z-20 w-full h-full cursor-pointer group overflow-hidden bg-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 text-left"
              title={player.currentTime > 1 ? `Resume ${withoutSymphonyKey(title)}` : `Play ${withoutSymphonyKey(title)}`}
              aria-label={player.currentTime > 1 ? `Resume ${withoutSymphonyKey(title)}` : `Play ${withoutSymphonyKey(title)}`}
            >
              <FullRecordingCover caption={caption} title={withoutSymphonyKey(title)} details={titleCard} sample={aspectClassName.includes('square')}/>
              <div className={'hidden'}>
                <span className="w-10 h-10 rounded-full bg-[#2A2621]/90 group-hover:bg-[#765B37] border-2 border-[#FAF8F5]/90 text-[#FAF8F5] shadow-lg flex items-center justify-center transition-all duration-200 group-hover:scale-105">
                  {player.isBuffering ? (
                    <Loader2 className="w-6 h-6 animate-spin text-[#FAF8F5]" />
                  ) : (
                    <Play className="w-6 h-6 fill-[#FAF8F5] text-[#FAF8F5] ml-0.5" />
                  )}
                </span>
              </div>

              {player.currentTime > 1 && !player.isBuffering && (
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-stone-950/85 border border-stone-700/70 font-mono text-[11px] tabular-nums text-stone-100 shadow-xs">
                  Paused · {formatTime(clampedCurrent)}
                </span>
              )}
            </button>
          )}
        </div>

        {/* Custom Archival Transport & Scrub Bar */}
        <div className="min-h-[42px] rounded-full bg-[#eceff0] px-3 py-1.5 flex items-center gap-2 text-left">
          {/* Play / Pause */}
          <button
            type="button"
            onClick={player.togglePlay}
            className="p-1 text-stone-900 hover:text-amber-900 transition-transform active:scale-95 cursor-pointer shrink-0"
            title={player.isPlaying ? 'Pause playback' : 'Play recording'}
            aria-label={player.isPlaying ? 'Pause' : 'Play'}
          >
            {player.isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          {/* Rewind 10s & Forward 15s */}
          <button
            type="button"
            onClick={() => player.seekDirectTo(clampedCurrent - 10)}
            className="p-1 text-stone-700 hover:text-amber-900 hover:bg-stone-200/60 rounded transition-colors cursor-pointer shrink-0"
            title="Rewind 10 seconds"
            aria-label="Rewind 10 seconds"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => player.seekDirectTo(clampedCurrent + 15)}
            className="p-1 text-stone-700 hover:text-amber-900 hover:bg-stone-200/60 rounded transition-colors cursor-pointer shrink-0"
            title="Forward 15 seconds"
            aria-label="Forward 15 seconds"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>

          {/* Interactive Timeline Scrubber */}
          <input
            type="range"
            min={0}
            max={effectiveDuration > 0 ? effectiveDuration : 100}
            step={0.5}
            value={effectiveDuration > 0 ? clampedCurrent : 0}
            disabled={effectiveDuration <= 0}
            onChange={(e) => player.seekDirectTo(parseFloat(e.target.value))}
            className="flex-1 min-w-0 h-1.5 accent-[#26333d] bg-stone-300 rounded-lg cursor-pointer disabled:opacity-50"
            aria-label={`Timeline scrubber for ${withoutSymphonyKey(title)}`}
          />

          {/* Tabular Time Display */}
          <span className="font-mono text-[11px] tabular-nums text-stone-700 shrink-0 whitespace-nowrap">
            <span className="text-amber-950 font-semibold">{formatTime(clampedCurrent)}</span>
            {effectiveDuration > 0 && (
              <>
                <span className="text-stone-400 mx-0.5">/</span>
                <span>{formatTime(effectiveDuration)}</span>
              </>
            )}
          </span>

          {/* Mute / Volume */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={player.toggleMute}
              className="p-1 text-stone-800 hover:text-amber-900 rounded transition-colors cursor-pointer"
              title={player.isMuted ? 'Unmute' : 'Mute'}
              aria-label={player.isMuted ? 'Unmute' : 'Mute'}
            >
              {player.isMuted || player.volume === 0 ? (
                <VolumeX className="w-4 h-4" />
              ) : player.volume < 50 ? (
                <Volume1 className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={player.isMuted ? 0 : player.volume}
              onChange={(e) => player.setUserVolume(parseFloat(e.target.value))}
              className="hidden sm:inline-block w-12 h-1 accent-[#26333d] bg-stone-300 rounded cursor-pointer"
              aria-label={`Volume slider for ${withoutSymphonyKey(title)}`}
            />
          </div>
        </div>

        {/* Caption */}
        <div className="mt-1.5 px-1 text-center text-xs font-serif italic text-stone-600">
          {caption}
        </div>
      </div>
    </div>
  );
};

/** Migrated samples retain their page links while using the shared MP3 player. */
export const FramedYouTubePlayer:React.FC<FramedYouTubePlayerProps>=(props)=>{
 const source=(migratedSampleAudio as Record<string,string>)[props.player.videoId];
 if(source)return <ArchiveAudioPlayer title={props.title} src={source} sample showBack className={props.className} id={props.iframeId+'-mp3'}/>;
 return <LegacyYouTubePlayer {...props}/>;
};
