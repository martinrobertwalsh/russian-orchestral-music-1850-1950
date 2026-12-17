/** Keep metadata keyed to the original source; proxy only the audio request. */
export function proxyArchiveAudio(src:string):string{
 try{
  const url=new URL(src);
  if(url.protocol!=='https:'||url.hostname!=='archive.org'||!url.pathname.startsWith('/download/')||!url.pathname.toLowerCase().endsWith('.mp3'))return src;
  const query=new URLSearchParams(url.search);query.set('proxy','sitewide-1');
  return 'https://forgotten-composers-rabl-test.martinrobertwalsh.workers.dev/audio'+url.pathname.slice('/download'.length)+'?'+query.toString()+url.hash;
 }catch{return src;}
}
