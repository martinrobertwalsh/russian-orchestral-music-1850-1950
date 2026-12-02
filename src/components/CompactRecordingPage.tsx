import React from 'react';
import {FramedYouTubePlayer} from './FramedYouTubePlayer';
import {ReadOnPopup} from './ReadOnPopup';

function textOf(node:React.ReactNode):string{
 if(typeof node==='string'||typeof node==='number')return String(node);
 if(Array.isArray(node))return node.map(textOf).join(' ');
 return React.isValidElement<{children?:React.ReactNode}>(node)?textOf(node.props.children):'';
}
function flattened(nodes:React.ReactNode):React.ReactNode[]{
 return React.Children.toArray(nodes).flatMap(node=>React.isValidElement<{children?:React.ReactNode}>(node)&&node.type===React.Fragment?flattened(node.props.children):[node]);
}
/** Compose the existing page content without duplicating its playback controller. */
export function CompactRecordingPage({children}:{children:React.ReactElement}){
 const top:React.ReactNode[]=[];let heading:React.ReactNode=null;
 let currentTitle=-1;let nextTitle=0;const snippets=new Map<number,React.ReactNode[]>();
 function walk(node:React.ReactNode):React.ReactNode{
  if(Array.isArray(node))return node.map(walk);
  if(!React.isValidElement<Record<string,any>>(node))return node;
  const props=node.props;
  if(node.type===FramedYouTubePlayer){top.push(React.cloneElement(node,{key:props.iframeId,className:'w-full max-w-md mt-0'}));return null;}
  if(node.type==='h1'){if(!heading)heading=node;return null;}
  if((typeof props.id==='string'&&props.id.endsWith('-audio-selector'))||props['data-top-movement-controls']!==undefined)return null;
  if(typeof props.className==='string'&&props.className.split(' ').includes('audio-work-link'))return null;
  if(node.type==='h2'){currentTitle=nextTitle++;return React.cloneElement(node,{'data-recording-work-heading':currentTitle});}
  const label=textOf(props.children);
  if((node.type==='button'&&/score\s+snippet/i.test(label))||(typeof node.type==='function'&&node.type.name==='ScoreSnippetTrigger')){
   const list=snippets.get(currentTitle)??[];list.push(React.cloneElement(node,{key:'snippet-'+list.length}));snippets.set(currentTitle,list);return null;
  }
  const direct=flattened(props.children);
  const buttons=direct.filter(child=>React.isValidElement(child)&&child.type==='button') as React.ReactElement<Record<string,any>>[];
  if(node.type==='div'&&buttons.length>=2&&direct.every(child=>React.isValidElement(child)&&child.type==='button')&&buttons.every(button=>/\bmov\b|movement|jump to/i.test(textOf(button.props.children)+' '+(button.props.title??'')))){
   top.push(React.cloneElement(node,{key:'movements-'+top.length,className:'mt-4 flex flex-wrap items-center justify-start gap-2'},buttons.map((button,index)=>React.cloneElement(button,{key:index},flattened(button.props.children).filter(child=>!React.isValidElement(child)||!['Play','svg'].includes(typeof child.type==='string'?child.type:(child.type as any)?.displayName??(child.type as any)?.name))))));return null;
  }
  return props.children===undefined?node:React.cloneElement(node,{},React.Children.map(props.children,walk));
 }
 const article=children as React.ReactElement<Record<string,any>>;
 const reading=React.Children.map(article.props.children,walk);
 function placeSnippets(node:React.ReactNode):React.ReactNode{
  if(Array.isArray(node))return node.map(placeSnippets);
  if(!React.isValidElement<Record<string,any>>(node))return node;
  const marker=node.props['data-recording-work-heading'];
  if(marker!==undefined)return <React.Fragment key={'work-'+marker}>{node}{snippets.has(marker)&&<div className="mt-2 mb-5 flex flex-wrap gap-3">{snippets.get(marker)}</div>}</React.Fragment>;
  return node.props.children===undefined?node:React.cloneElement(node,{},React.Children.map(node.props.children,placeSnippets));
 }
 return React.cloneElement(article,{},<div className="max-w-4xl mx-auto">{heading&&<header>{heading}</header>}<div className="w-full space-y-6 text-left">{top}</div><ReadOnPopup id={article.props.id??'recording'}>{snippets.has(-1)&&<div className="mb-5">{snippets.get(-1)}</div>}{placeSnippets(reading)}</ReadOnPopup></div>);
}
