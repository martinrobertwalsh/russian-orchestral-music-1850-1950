import React,{useState} from 'react';
import {CardsCarousel,CarouselCard} from './CardsCarousel';
const VasilenkoPost=React.lazy(()=>import('./VasilenkoPost').then(module=>({default:module.VasilenkoPost})));
export const TO_FOLLOW_ARTICLES:CarouselCard[]=[{id:'vasilenko',name:'Sergei Vasilenko',dates:'1872–1956',image:import.meta.env.BASE_URL+'assets/vasilenko.webp',quote:'',notableWork:'Symphony No. 1 (1906)',category:'to-follow',tags:[]}];
export function ToFollowTab(){const [open,setOpen]=useState(false);if(open)return <VasilenkoPost onBack={()=>{setOpen(false);window.scrollTo({top:0,behavior:'smooth'});}}/>;return <section className="w-full min-w-0"><CardsCarousel alphaIndexTitle="Sample Composers (A–Z)" showAlphaIndex cards={TO_FOLLOW_ARTICLES} centerControls onSelectCard={()=>{setOpen(true);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});}}/></section>;}
