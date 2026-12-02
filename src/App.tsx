import {initialSharedCollection} from './utils/shareNavigation';
import {PageLoadBoundary} from './components/PageLoadBoundary';
import {CollectionBrowser} from './components/CollectionBrowser';
import {ContactModal} from './components/ContactModal';
import React,{useEffect,useState} from 'react';
import {HeroSection} from './components/HeroSection';
import {ArchiveTab} from './components/ArchiveTab';
import {ToFollowTab} from './components/ToFollowTab';
import {WelcomeModal} from './components/WelcomeModal';
import {trackPage} from './lib/analytics';
type Tab='home'|'welcome'|'to-follow'|'archive'|'contact';
export default function App(){
 const [collection,setCollection]=useState<'archive'|'to-follow'>(initialSharedCollection);
 const [collectionReset,setCollectionReset]=useState(0);

 const [activeTab,setActiveTab]=useState<Tab>('home');
 const [welcome,setWelcome]=useState(false);
 const [featured,setFeatured]=useState(false);
 const [contact,setContact]=useState(false);
 const [showArrival,setShowArrival]=useState(true);
 const [arrivalFading,setArrivalFading]=useState(false);
 useEffect(()=>{const fade=window.setTimeout(()=>setArrivalFading(true),2000);const hide=window.setTimeout(()=>setShowArrival(false),5050);return()=>{clearTimeout(fade);clearTimeout(hide);};},[]);
 const change=(tab:Tab)=>{if(tab==='archive'||tab==='to-follow')setCollection(tab);if(tab==='home'||tab==='archive'||tab==='to-follow')setCollectionReset(v=>v+1);if(tab==='contact'){setContact(true);return;}if(tab==='welcome'){setWelcome(true);return;}setActiveTab(tab);setFeatured(false);window.scrollTo({top:tab==='home'?0:(document.getElementById('site-hero')?.offsetHeight ?? 0),behavior:'smooth'});};
 useEffect(()=>{trackPage(activeTab==='home'?'/':'/'+activeTab,activeTab+' — Russian Forgotten Composers');},[activeTab]);
 return <div className="w-full min-h-screen bg-[#FAF8F5] text-stone-900 flex flex-col selection:bg-amber-200 selection:text-stone-900">
 <HeroSection activeTab={activeTab} onTabChange={change} onOpenWelcome={()=>setWelcome(true)} showArrivalPopup={false} isArrivalFading={arrivalFading} onDismissArrival={()=>setShowArrival(false)}/>
 <main className="flex-1"><PageLoadBoundary key={activeTab}><React.Suspense fallback={<div role="status" className="px-6 py-10 font-serif text-stone-600">Loading…</div>}>
{(activeTab==='home'||activeTab==='archive'||activeTab==='to-follow')&&<CollectionBrowser collection={collection} resetKey={collectionReset} onChange={change}/>}
 
 </React.Suspense></PageLoadBoundary></main>
 <ContactModal isOpen={contact} onClose={()=>setContact(false)}/><WelcomeModal isOpen={welcome} onClose={()=>setWelcome(false)}/></div>;
}

