import React from 'react';
export function CountryFlag({country,background=false}:{country:string;background?:boolean}) {
 const key=country.toLowerCase();
 let artwork;
 if(/britain|united kingdom|uk/.test(key)) artwork=<><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="white" strokeWidth="9"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="4"/><path d="M30 0V40M0 20H60" stroke="white" strokeWidth="14"/><path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="8"/></>;
 else if(/german/.test(key)) artwork=<><path fill="#111" d="M0 0H60V14H0z"/><path fill="#D00" d="M0 13H60V27H0z"/><path fill="#FFCE00" d="M0 27H60V40H0z"/></>;
 else if(/austria/.test(key)) artwork=<><rect width="60" height="40" fill="#ED2939"/><path fill="white" d="M0 13H60V27H0z"/></>;
 else if(/france/.test(key)) artwork=<><rect width="60" height="40" fill="white"/><path fill="#002395" d="M0 0H20V40H0z"/><path fill="#ED2939" d="M40 0H60V40H40z"/></>;
 else if(/usa|united states|america/.test(key)) artwork=<><rect width="60" height="40" fill="white"/>{Array.from({length:7},(_,i)=><rect key={i} y={i*40/6.5} width="60" height={40/13} fill="#B22234"/>)}<rect width="25" height="22" fill="#3C3B6E"/>{Array.from({length:20},(_,i)=><circle key={i} cx={3+(i%5)*4.7} cy={3+Math.floor(i/5)*5.2} r="0.85" fill="white"/>)}</>;
 else return null;
 const flagId='cloth-'+key.replace(/[^a-z]/g,'');
 const seed=key.split('').reduce((sum,c)=>sum+c.charCodeAt(0),0);
 return <svg aria-hidden="true" viewBox="-3 -3 66 46" preserveAspectRatio="none" className={background?"absolute inset-0 w-full h-full":"inline-block w-6 h-4 mr-3 align-middle shrink-0 overflow-hidden"}>
 <defs><filter id={flagId} x="-15%" y="-20%" width="130%" height="140%" colorInterpolationFilters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".025 .065" numOctaves="1" seed={seed} result="wave"/><feDisplacementMap in="SourceGraphic" in2="wave" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter><linearGradient id={flagId+'-light'} x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stopColor="#000" stopOpacity=".35"/><stop offset=".13" stopColor="#fff" stopOpacity=".38"/><stop offset=".25" stopColor="#000" stopOpacity=".48"/><stop offset=".34" stopColor="#fff" stopOpacity=".35"/><stop offset=".47" stopColor="#000" stopOpacity=".42"/><stop offset=".58" stopColor="#fff" stopOpacity=".38"/><stop offset=".72" stopColor="#000" stopOpacity=".45"/><stop offset=".85" stopColor="#fff" stopOpacity=".35"/><stop offset="1" stopColor="#000" stopOpacity=".3"/></linearGradient></defs>
 <g filter={'url(#'+flagId+')'}>{artwork}<rect width="60" height="40" fill={'url(#'+flagId+'-light)'}/></g></svg>;
}
