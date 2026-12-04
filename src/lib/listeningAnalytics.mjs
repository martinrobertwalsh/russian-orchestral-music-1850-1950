/** Anonymous, in-memory listening totals. Seeking and buffering earn no time. */
export function installListeningAnalytics(send, country, doc = document, now = () => performance.now()) {
 const recordings = new Map();
 const active = new Map();
 function sample(audio) {
  const state = active.get(audio); if (!state) return;
  const stamp = now(); const media = audio.currentTime;
  const elapsed = Math.max(0, (stamp - state.wall) / 1000);
  const delta = media - state.media;
  if (!audio.seeking && delta > 0 && delta <= elapsed * Math.max(1, audio.playbackRate) + 0.3) {
   state.record.seconds += Math.min(elapsed, delta / Math.max(0.1, audio.playbackRate));
   for (const minute of [1, 5, 10]) {
    if (state.record.seconds >= minute * 60 && !state.record.sent.has(minute)) {
     state.record.sent.add(minute); emit(state.record, minute + '-min');
    }
   }
  }
  state.wall = stamp; state.media = media;
 }
 function emit(record, milestone) {
  send({path:'listen-' + country + '-' + record.key + '-' + milestone,
   title:country + ' — ' + record.title + ' — ' + (milestone === 'start' ? 'Playback started' : milestone + ' listened'), event:true});
 }
 function handler(event) {
  const audio = event.target;
  if (!audio || audio.tagName !== 'AUDIO') return;
  if (event.type === 'playing') {
   const source = audio.currentSrc || audio.src; if (!source) return;
   let record = recordings.get(source);
   if (!record) {
    const key = source.split('/').pop().split('?')[0];
    record = {key, title:audio.getAttribute('aria-label') || decodeURIComponent(key), seconds:0, sent:new Set()};
    recordings.set(source, record); emit(record,'start');
   }
   active.set(audio,{record,wall:now(),media:audio.currentTime});
  } else {
   sample(audio);
   if (event.type !== 'timeupdate') active.delete(audio);
  }
 }
 const events=['playing','timeupdate','pause','waiting','seeking','ended','emptied','error'];
 events.forEach(type=>doc.addEventListener(type,handler,true));
 return ()=>events.forEach(type=>doc.removeEventListener(type,handler,true));
}
