import {ZolotarevPost} from './components/ZolotarevPost';
import {ContactModal} from './components/ContactModal';
import React,{useEffect,useState} from 'react';
import {HeroSection} from './components/HeroSection';
import {HomeColumns} from './components/HomeColumns';
import {ArchiveTab} from './components/ArchiveTab';
import {ToFollowTab} from './components/ToFollowTab';
import {WelcomeModal} from './components/WelcomeModal';
import {trackPage} from './lib/analytics';
type Tab='home'|'welcome'|'to-follow'|'archive'|'contact';
export default function App(){
 const [activeTab,setActiveTab]=useState<Tab>('home');
 const [welcome,setWelcome]=useState(false);
 const [featured,setFeatured]=useState(false);
 const [contact,setContact]=useState(false);
 const [showArrival,setShowArrival]=useState(true);
 const [arrivalFading,setArrivalFading]=useState(false);
 useEffect(()=>{const fade=window.setTimeout(()=>setArrivalFading(true),2000);const hide=window.setTimeout(()=>setShowArrival(false),5050);return()=>{clearTimeout(fade);clearTimeout(hide);};},[]);
 const change=(tab:Tab)=>{if(tab==='contact'){setContact(true);return;}if(tab==='welcome'){setWelcome(true);return;}setActiveTab(tab);setFeatured(false);window.scrollTo({top:tab==='home'?0:(document.getElementById('site-hero')?.offsetHeight ?? 0),behavior:'smooth'});};
 useEffect(()=>{trackPage(activeTab==='home'?'/':'/'+activeTab,activeTab+' — Russian Forgotten Composers');},[activeTab]);
 return <div className="w-full min-h-screen bg-[#FAF8F5] text-stone-900 flex flex-col selection:bg-amber-200 selection:text-stone-900">
 <HeroSection activeTab={activeTab} onTabChange={change} onOpenWelcome={()=>setWelcome(true)} showArrivalPopup={false} isArrivalFading={arrivalFading} onDismissArrival={()=>setShowArrival(false)}/>
 <main className="flex-1">
 {activeTab==='home'&&!featured&&<HomeColumns onOpenFeatured={()=>{setFeatured(true);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});}}  onOpenArchive={()=>change('archive')} onOpenToFollow={()=>change('to-follow')}/>}
 {activeTab==='home'&&featured&&<ZolotarevPost onBack={()=>setFeatured(false)}/>}
 {activeTab==='archive'&&<ArchiveTab/>}{activeTab==='to-follow'&&<ToFollowTab/>}
 
 </main><footer className="w-full bg-[#1F1C18] text-stone-400 py-5 px-4 text-center font-serif border-t border-stone-800"><p className="text-amber-200 text-sm tracking-wider uppercase font-semibold">Forgotten Composers: Russian Orchestral Music 1850–1950</p><p className="text-xs mt-2">Enquiries: <a href="mailto:martinrobertwalsh@gmail.com" className="hover:text-amber-300">martinrobertwalsh@gmail.com</a></p></footer>
 <ContactModal isOpen={contact} onClose={()=>setContact(false)}/><WelcomeModal isOpen={welcome} onClose={()=>setWelcome(false)}/></div>;
}

