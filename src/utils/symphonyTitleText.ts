import React from 'react';
import {withoutSymphonyKey} from './symphonyTitle.mjs';

export function withoutSymphonyKeysInText(children:React.ReactNode):React.ReactNode {
 return React.Children.map(children,child=>{
  if(typeof child==='string')return withoutSymphonyKey(child);
  if(!React.isValidElement<{children?:React.ReactNode}>(child)||child.props.children===undefined)return child;
  return React.cloneElement(child,{},withoutSymphonyKeysInText(child.props.children));
 });
}
