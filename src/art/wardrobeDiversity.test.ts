import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {ALL_WEARABLES,WARDROBE} from '../data/motivation';
import {originalDesign,ORIGINAL_WORLD_DESIGNS} from '../data/originalWardrobeDesigns';
import {WearableArt} from './WardrobeArt';

test('the 230 wearable IDs have distinct vector geometry even when given the same color',()=>{
 const seen=new Map<string,string>();
 assert.equal(ALL_WEARABLES.length,230);
 for(const item of ALL_WEARABLES){
  const markup=renderToStaticMarkup(React.createElement('svg',null,React.createElement(WearableArt,{item:{...item,color:'#aaaaaa'}})));
  // Compare geometry, not color, material, name, reward rule, or emblem.
  const geometry=Array.from(markup.matchAll(/<(path|circle|ellipse|rect|line|polygon|polyline|g)\b([^>]*?)\/?>/g),m=>m[1]+m[2].replace(/\s(?:fill|stroke|opacity|fill-opacity|stroke-opacity|stroke-width|stroke-linecap|stroke-linejoin|id|class|style)="[^"]*"/g,'')).join('|');
  assert.ok(geometry,item.id+' is missing artwork');
  assert.equal(seen.has(geometry),false,item.id+' duplicates '+seen.get(geometry));
  seen.set(geometry,item.id);
 }
});
test('the 64 original world rewards retain their IDs, categories and thresholds',()=>{
 const old=WARDROBE.filter(a=>a.id.startsWith('wear_'));
 assert.equal(old.length,64);
 const outlines=new Set<string>();
 for(const item of old){
  const design=originalDesign(item.id)!;
  assert.equal(design[0],item.slot);
  assert.equal(item.rule.kind,'world');
  if(item.rule.kind==='world')assert.equal(item.rule.n,item.id.endsWith('_0')?2:4);
  assert.ok(!outlines.has(design[2]),item.id);
  outlines.add(design[2]);
 }
 assert.equal(Object.keys(ORIGINAL_WORLD_DESIGNS).length,32);
});
