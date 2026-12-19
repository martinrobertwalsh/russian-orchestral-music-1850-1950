import React from 'react';
const countries=[
  {
    "name": "Germany",
    "repository": "german-orchestral-music-1850-1950",
    "flag": "de",
    "complete": 25,
    "sample": 11
  },
  {
    "name": "Great Britain",
    "repository": "british-composers-orchestral-music-1850-1950",
    "flag": "gb",
    "complete": 13,
    "sample": 1
  },
  {
    "name": "USA",
    "repository": "american-orchestral-music-1850-1950",
    "flag": "us",
    "complete": 5,
    "sample": 3
  },
  {
    "name": "Austria",
    "repository": "austrian-orchestral-music-1859-1950",
    "flag": "at",
    "complete": 4,
    "sample": 2
  },
  {
    "name": "France",
    "repository": "french-orchestral-music-1850-1950",
    "flag": "fr",
    "complete": 2,
    "sample": 2
  },
  {
    "name": "Belgium",
    "repository": "belgian-orchestral-music-1850-1950",
    "flag": "be",
    "complete": 2,
    "sample": 1
  },
  {
    "name": "Italy",
    "repository": "italian-orchestral-music-1850-1950",
    "flag": "it",
    "complete": 0,
    "sample": 2
  },
  {
    "name": "Russia",
    "repository": "russian-orchestral-music-1850-1950",
    "flag": "ru",
    "complete": 1,
    "sample": 1
  }
,{name:'Hungary',repository:'hungarian-orchestral-music-1850-1950',flag:'hu',complete:0,sample:1}
].sort((a,b)=>(b.complete+b.sample)-(a.complete+a.sample)||a.name.localeCompare(b.name));
export function CountryMenuLinks({onSelect}:{onSelect:()=>void}){return <div data-country-menu="" className="w-full min-w-0"><div className="grid grid-cols-[minmax(0,2.15fr)_repeat(3,minmax(0,1fr))] gap-1 px-2 pb-2 font-serif text-sm sm:text-base text-stone-600 border-b border-stone-300"><span>Country</span><span className="text-center">Complete</span><span className="text-center">Sample</span><span className="text-center">Total</span></div>{countries.map(({name,repository,flag,complete,sample})=><a key={repository} role="menuitem" aria-current={import.meta.env.BASE_URL.split('/').includes(repository) ? 'page' : undefined} style={import.meta.env.BASE_URL.split('/').includes(repository) ? {backgroundColor:'#f1e6ce',color:'#694b1c',boxShadow:'inset 3px 0 #ad8b43'} : undefined} href={'https://martinrobertwalsh.github.io/'+repository+'/'} onClick={onSelect} className="grid grid-cols-[minmax(0,2.15fr)_repeat(3,minmax(0,1fr))] items-center gap-1 w-full min-h-11 px-2 py-2 font-serif text-base sm:text-lg leading-tight text-stone-800 hover:text-amber-900 hover:bg-amber-50 border-b border-stone-200 transition-colors"><span className="flex items-center gap-1.5"><img src={import.meta.env.BASE_URL+'menu-flags/'+flag+'.svg'} alt="" width={30} height={21} className="w-[26px] h-[18px] sm:w-[30px] sm:h-[21px] shrink-0 border border-stone-200"/><span className="text-[18px] sm:text-[22px]">{name}</span></span><span className="text-center tabular-nums" style={{fontFamily:'Arial, sans-serif',fontSize:13,fontWeight:400}}>{complete}</span><span className="text-center tabular-nums" style={{fontFamily:'Arial, sans-serif',fontSize:13,fontWeight:400}}>{sample}</span><span className="text-center tabular-nums" style={{fontFamily:'Arial, sans-serif',fontSize:13,fontWeight:400}}>{complete+sample}</span></a>)}</div>;}
