import React from 'react';
export class PageLoadBoundary extends React.Component<{children:React.ReactNode},{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 render(){return this.state.failed?<div role="alert" className="mx-4 my-8 rounded border border-stone-300 bg-white p-6 font-serif text-stone-800"><p>This page could not load. Please reload to get the latest version.</p><button type="button" onClick={()=>window.location.reload()} className="mt-4 rounded border border-stone-300 bg-white px-4 py-2 cursor-pointer">Reload page</button></div>:this.props.children;}
}
