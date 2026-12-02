import React from 'react';
import { CardsCarousel, CarouselCard } from './CardsCarousel';
export const TO_FOLLOW_ARTICLES: CarouselCard[] = [];
export const ToFollowTab: React.FC = () => <section className="w-full min-w-0">{TO_FOLLOW_ARTICLES.length ? <CardsCarousel alphaIndexTitle="Sample Composers (A–Z)" showAlphaIndex cards={TO_FOLLOW_ARTICLES} centerControls={true} /> : <div className="bg-white border border-stone-200 rounded-xl p-10 text-center font-serif text-stone-600">Opening extracts and works for future completion will appear here.</div>}</section>;
