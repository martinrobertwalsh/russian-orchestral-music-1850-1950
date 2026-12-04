import React from 'react';
import {ShowComposerHeading} from './PlayerHeading';
import {FramedYouTubePlayer} from './FramedYouTubePlayer';
import {ArchiveAudioPlayer} from './ArchiveAudioPlayer';
import {ReadingButton,RecordingLinks,noWorkNotesMessage,splitRecordingReading} from './ReadOnPopup';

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
 const top:React.ReactNode[]=[];const players=new Map<number,number>();const sampleRecordings=new Set<number>();let heading:React.ReactNode=null;
 function walk(node:React.ReactNode):React.ReactNode{
  if(Array.isArray(node))return node.map(walk);
  if(!React.isValidElement<Record<string,any>>(node))return node;
  const props=node.props;
  if(node.type===FramedYouTubePlayer||node.type===ArchiveAudioPlayer){top.push(React.cloneElement(node,{key:props.iframeId??props.src,className:'w-full max-w-md mt-0'}));if(props.sample||props.aspectClassName?.includes('square'))sampleRecordings.add(players.size);players.set(top.length-1,players.size);return null;}
  if(node.type==='h1'){if(!heading)heading=node;return null;}
  if((typeof props.id==='string'&&props.id.endsWith('-audio-selector'))||props['data-top-movement-controls']!==undefined)return null;
  if(typeof props.className==='string'&&props.className.split(' ').includes('audio-work-link'))return null;
  const direct=flattened(props.children);
  const buttons=direct.filter(child=>React.isValidElement(child)&&child.type==='button') as React.ReactElement<Record<string,any>>[];
  if(node.type==='div'&&buttons.length>=2&&direct.every(child=>React.isValidElement(child)&&child.type==='button')&&buttons.every(button=>/\bmov\b|movement|jump to/i.test(textOf(button.props.children)+' '+(button.props.title??'')))){
   top.push(React.cloneElement(node,{key:'movements-'+top.length,className:'recording-movement-buttons mt-4 flex flex-wrap items-center justify-center gap-2'},buttons.map((button,index)=>React.cloneElement(button,{key:index},flattened(button.props.children).filter(child=>!React.isValidElement(child)||!['Play','svg'].includes(typeof child.type==='string'?child.type:(child.type as any)?.displayName??(child.type as any)?.name))))));return null;
  }
  return props.children===undefined?node:React.cloneElement(node,{},React.Children.map(props.children,walk));
 }
 const article=children as React.ReactElement<Record<string,any>>;
 const {biography,works,overlays}=splitRecordingReading(React.Children.map(article.props.children,walk));
 const biographyContent=<>{heading}{biography}</>;
 const recordingLinks=(index:number)=>{
  const sample=sampleRecordings.has(index);
  const bio=sample?<p className="font-serif text-lg">{noWorkNotesMessage}</p>:biographyContent;
  return <RecordingLinks key={'links-'+index} work={works.get(index)} sample={sample} biography={index===0?bio:undefined}/>;
 };
 const recordingTop:React.ReactNode[]=[];
 let recording:number|undefined;
 top.forEach((node,index)=>{
  if(players.has(index)){
   if(recording!==undefined)recordingTop.push(recordingLinks(recording));
   recording=players.get(index);
  }
  const playerIndex=players.get(index);
  recordingTop.push(playerIndex===undefined?node:<ShowComposerHeading.Provider key={playerIndex} value={playerIndex===0}>{node}</ShowComposerHeading.Provider>);
 });
 if(recording!==undefined)recordingTop.push(recordingLinks(recording));
 return React.cloneElement(article,{},<div className="max-w-4xl mx-auto">{heading&&<header>{heading}</header>}<div className="w-full space-y-6 text-left">{recordingTop}</div>{recording===undefined&&<ReadingButton label="Biography">{biographyContent}</ReadingButton>}{overlays}</div>);
}
