import{E as e,T as t,h as n,n as r,t as i,w as a}from"./client-Dcjfynvk.js";import{t as o}from"./cRQe3YZDHb8MUoXyAUp1aa.frame-FvGjr8is.js";import{t as s}from"./tTVRAEgMY3YNDnTsvUKrqr.frame-R-a9zh2t.js";import{t as c}from"./aghCn73nwix3tWVs3rWa2T.frame-CQBikRn1.js";import{t as l}from"./pWjpFpfe5a3iXtZ8h8rjrz.frame-CMHjDWTy.js";import{t as u}from"./qU1ALRP59493krVTmFNXL3.frame-CEi66eif.js";import{t as d}from"./iJ3TjZeJE8QRCYTXwbkLuS.frame-C53hiAtR.js";var f=t({default:()=>g,viewport:()=>`web`}),p=e(a(),1),m=n(),h={home:`cRQe3YZDHb8MUoXyAUp1aa`,catalogue:`tTVRAEgMY3YNDnTsvUKrqr`,brands:`aghCn73nwix3tWVs3rWa2T`,solutions:`pWjpFpfe5a3iXtZ8h8rjrz`,about:`qU1ALRP59493krVTmFNXL3`,contact:`iJ3TjZeJE8QRCYTXwbkLuS`};function g({start:e}){let t=Object.keys(h).find(t=>h[t]===e)??`home`,[n,r]=(0,p.useState)(t),[i,a]=(0,p.useState)({}),f=(0,p.useRef)(null),g=(e,t={})=>{a(t),r(e)};return(0,p.useEffect)(()=>{f.current?.scrollIntoView({block:`start`})},[n,i]),(0,m.jsxs)(`div`,{ref:f,children:[n===`home`&&(0,m.jsx)(o,{onNavigate:g}),n===`catalogue`&&(0,m.jsx)(s,{query:i.query??``,brand:i.brand??`all`,category:i.category??`all`,openPart:``,onNavigate:g},JSON.stringify(i)),n===`brands`&&(0,m.jsx)(c,{onNavigate:g}),n===`solutions`&&(0,m.jsx)(l,{onNavigate:g}),n===`about`&&(0,m.jsx)(u,{onNavigate:g}),n===`contact`&&(0,m.jsx)(d,{state:`default`,inquiry:i.inquiry??[],onNavigate:g})]})}var _=`import React, { useEffect, useRef, useState } from 'react'

import Home from '../cRQe3YZDHb8MUoXyAUp1aa.frame'
import Catalogue from '../tTVRAEgMY3YNDnTsvUKrqr.frame'
import Brands from '../aghCn73nwix3tWVs3rWa2T.frame'
import Solutions from '../pWjpFpfe5a3iXtZ8h8rjrz.frame'
import About from '../qU1ALRP59493krVTmFNXL3.frame'
import Contact from '../iJ3TjZeJE8QRCYTXwbkLuS.frame'

import type { NavParams, PageId } from '../shared/app/routes'

const FRAME: Record<PageId, string> = {
  home: 'cRQe3YZDHb8MUoXyAUp1aa',
  catalogue: 'tTVRAEgMY3YNDnTsvUKrqr',
  brands: 'aghCn73nwix3tWVs3rWa2T',
  solutions: 'pWjpFpfe5a3iXtZ8h8rjrz',
  about: 'qU1ALRP59493krVTmFNXL3',
  contact: 'iJ3TjZeJE8QRCYTXwbkLuS',
}

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

type Props = { start?: string }

export default function Prototype({ start }: Props) {
  const initial = (Object.keys(FRAME) as PageId[]).find((k) => FRAME[k] === start) ?? 'home'
  const [page, setPage] = useState<PageId>(initial)
  const [params, setParams] = useState<NavParams>({})
  const top = useRef<HTMLDivElement>(null)

  const navigate = (next: PageId, p: NavParams = {}) => {
    setParams(p)
    setPage(next)
  }

  useEffect(() => {
    top.current?.scrollIntoView({ block: 'start' })
  }, [page, params])

  return (
    <div ref={top}>
      {page === 'home' && <Home onNavigate={navigate} />}
      {page === 'catalogue' && (
        <Catalogue
          key={JSON.stringify(params)}
          query={params.query ?? ''}
          brand={params.brand ?? 'all'}
          category={params.category ?? 'all'}
          openPart=""
          onNavigate={navigate}
        />
      )}
      {page === 'brands' && <Brands onNavigate={navigate} />}
      {page === 'solutions' && <Solutions onNavigate={navigate} />}
      {page === 'about' && <About onNavigate={navigate} />}
      {page === 'contact' && <Contact state="default" inquiry={params.inquiry ?? []} onNavigate={navigate} />}
    </div>
  )
}
`,v=r(),y=e(i(),1),b=Object.assign({"./index.tsx":f}),x=Object.assign({}),S=Object.assign({}),C=Object.assign({}),w=Object.assign({"./index.tsx":_}),T=typeof window<`u`&&window.parent!==window,E=globalThis,D=E.__mpFrameOverrides??={byFrame:{},listeners:new Set};E.__mpUseFrameOverrides=e=>(0,p.useSyncExternalStore)(O,()=>D.byFrame[e]);function O(e){return D.listeners.add(e),()=>{D.listeners.delete(e)}}function k(e){D.byFrame=e,D.listeners.forEach(e=>e())}E.__mpShowFrame=Object.assign(A,{start:new URLSearchParams(window.location.search).get(`start`)});function A(e){let t=!1,n=!1,r=()=>{if(n)return;let r=N(e),i=e.getBoundingClientRect().top-(r?r.getBoundingClientRect().top:0),a=r?r.clientHeight:window.innerHeight;!t&&i<=a/4||(t=!0,r?r.scrollTop+=i:window.scrollBy(0,i))};r();let i=()=>{window.requestAnimationFrame(r),window.setTimeout(r,M)},a=[`wheel`,`touchstart`,`keydown`,`pointerdown`],o=()=>{n=!0,window.clearTimeout(s),a.forEach(e=>window.removeEventListener(e,o)),document.removeEventListener(`load`,i,!0),document.removeEventListener(`error`,i,!0)},s=window.setTimeout(o,j);return a.forEach(e=>window.addEventListener(e,o,{passive:!0})),document.addEventListener(`load`,i,!0),document.addEventListener(`error`,i,!0),o}var j=5e3,M=100;function N(e){for(let t=e.parentElement;t&&t!==document.body;t=t.parentElement){let{overflowY:e}=getComputedStyle(t);if((e===`auto`||e===`scroll`)&&t.scrollHeight>t.clientHeight)return t}return null}if(T){let e=Object.entries(w).map(([e,t])=>({path:e.slice(2),code:t}));JSON.stringify(e)!==void 0&&window.parent.postMessage({type:`mp:frames-bundle`,files:e},`*`)}function P(){V();let[e]=(0,p.useState)(()=>window.location.pathname),t=B();return(0,m.jsx)(F,{path:e},t)}function F({path:e}){let t=H(e);if(t){let e=t.kind===`frames`?S:C,n=`./${t.explorationId}.exploration/${t.kind}/${t.takeId}.tsx`,r=`${t.explorationId}/${t.takeId}`;return t.kind===`frames`?(0,m.jsx)(L,{id:r,Frame:e[n]?.default,file:n}):(0,m.jsx)(I,{id:r,Prototype:e[n]?.default,file:n})}let n=U(e,`/frames/`);if(n){let[e,t]=n.split(`/`),r=t?`./${e}.exploration/frames/${t}.tsx`:`./${n}.frame/index.tsx`,i=(t?S:x)[r]?.default;return(0,m.jsx)(L,{id:n,Frame:i,file:r})}let r=U(e,`/prototypes/`),[i,a]=(r??``).split(`/`);if(a){let e=`./${i}.exploration/prototypes/${a}.tsx`;return(0,m.jsx)(I,{id:r??``,Prototype:C[e]?.default,file:e})}return(0,m.jsx)(I,{id:r??``,Prototype:b[`./index.tsx`]?.default,file:`./index.tsx`})}function I({id:e,Prototype:t,file:n}){let r=new URLSearchParams(window.location.search).get(`start`)??void 0,i=z(e);if(t)return(0,m.jsx)(t,{...i,start:r});let a=Object.keys(x).sort()[0],o=a?x[a]?.default:void 0;return o&&n===`./index.tsx`?(0,m.jsx)(o,{}):n in w?(0,m.jsx)(G,{message:`${n.slice(2)} has no default export.`}):(0,m.jsx)(q,{})}function L({id:e,Frame:t,file:n}){let r=R(e);return t?(0,m.jsx)(t,{...r}):n in w?(0,m.jsx)(K,{}):(0,m.jsx)(q,{})}function R(e){let[t,n]=(0,p.useState)({});return(0,p.useEffect)(()=>{let t=t=>{let r=t.data;r&&r.type===`mp:frame-props`&&r.frameId===e&&n(r.props&&typeof r.props==`object`?r.props:{})};return window.addEventListener(`message`,t),T&&window.parent.postMessage({type:`mp:frame-props-request`,frameId:e},`*`),()=>window.removeEventListener(`message`,t)},[e]),t}function z(e){let[t,n]=(0,p.useState)({});return(0,p.useEffect)(()=>{let t=t=>{let r=t.data;r&&r.type===`mp:prototype-props`&&r.prototypeId===e&&(n(r.props&&typeof r.props==`object`?r.props:{}),k(r.frameProps&&typeof r.frameProps==`object`?r.frameProps:{}))};return window.addEventListener(`message`,t),T&&e&&window.parent.postMessage({type:`mp:prototype-props-request`,prototypeId:e},`*`),()=>window.removeEventListener(`message`,t)},[e]),t}function B(){let[e,t]=(0,p.useState)(0);return(0,p.useEffect)(()=>{let e=e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let n=e.target instanceof Element?e.target.closest(`a[href]`):null;if(!(n instanceof HTMLAnchorElement)||n.hasAttribute(`download`)||n.target&&n.target!==`_self`||n.getAttribute(`href`)?.startsWith(`#`))return;let r=new URL(n.href),i=window.location;if(r.protocol!==`http:`&&r.protocol!==`https:`||r.origin!==i.origin||r.hash&&r.pathname===i.pathname&&r.search===i.search)return;e.preventDefault(),window.history.pushState(null,``,r.pathname+r.search+r.hash),(0,v.flushSync)(()=>t(e=>e+1));let a=W(r.hash.slice(1)),o=a?document.getElementById(a):null;o?o.scrollIntoView():window.scrollTo(0,0)};return document.addEventListener(`click`,e),()=>document.removeEventListener(`click`,e)},[]),e}function V(){(0,p.useEffect)(()=>{if(!T)return;let e=``,t=()=>{let t=document.elementFromPoint(2,2),n=``;for(;t;){let e=getComputedStyle(t).backgroundColor;if(e&&e!==`transparent`&&!/rgba\(.*,\s*0\)$/.test(e)){n=e;break}t=t.parentElement}n||=`#ffffff`,n!==e&&(e=n,window.parent.postMessage({type:`mp:frames-background`,color:n},`*`))};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[])}function H(e){let t=e.lastIndexOf(`/explorations/`);if(t===-1)return null;let[n,r,i]=e.slice(t+14).split(`/`).map(W);return!n||!i||r!==`frames`&&r!==`prototypes`?null:{explorationId:n,kind:r,takeId:i}}function U(e,t){let n=e.lastIndexOf(t);if(n===-1)return null;let r=e.slice(n+t.length).split(`/`)[0];return r?W(r):null}function W(e){try{return decodeURIComponent(e)}catch{return e}}function G({message:e}){return(0,m.jsx)(`div`,{className:`flex min-h-full w-full items-center justify-center p-6 text-center text-sm text-slate-500`,children:e})}function K(){return(0,m.jsx)(`div`,{"data-mp-placeholder":!0,className:`min-h-full w-full bg-slate-50`})}function q(){return(0,m.jsx)(`div`,{"data-mp-placeholder":!0,className:`min-h-full w-full`})}var J=document.getElementById(`root`);J&&y.createRoot(J).render((0,m.jsx)(P,{}));