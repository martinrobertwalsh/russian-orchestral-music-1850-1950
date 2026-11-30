import React from 'react';
import { CardsCarousel, CarouselCard } from './CardsCarousel';
export const TO_FOLLOW_ARTICLES: CarouselCard[] = [];
export const ToFollowTab: React.FC = () => <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8"><h2 className="font-serif text-2xl text-center font-bold tracking-wide text-amber-900 border-b border-stone-200 pb-4">SAMPLES <span className="font-normal text-stone-500 text-lg sm:text-xl">– for future completion</span></h2>{TO_FOLLOW_ARTICLES.length ? <CardsCarousel cards={TO_FOLLOW_ARTICLES} centerControls={true} /> : <div className="bg-white border border-stone-200 rounded-xl p-10 text-center font-serif text-stone-600">Opening extracts and works for future completion will appear here.</div>}</section>;
