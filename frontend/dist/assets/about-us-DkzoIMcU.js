import{E as e,h as t,t as n,u as r,w as i}from"./client-Dcjfynvk.js";import{n as a}from"./qU1ALRP59493krVTmFNXL3.frame-CEi66eif.js";var o=`import React from 'react'
import { ArrowRight } from 'lucide-react'

import { SiteHeader } from '../shared/components/layout/SiteHeader'
import { SiteFooter } from '../shared/components/layout/SiteFooter'
import { company } from '../shared/config/company'
import { brands } from '../shared/features/brands/data/brands'
import type { Navigate } from '../shared/app/routes'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function About(props: Props) {
  const { introduction, onNavigate } = { ...args, ...props }

  return (
    <div className="min-h-full bg-paper">
      <SiteHeader active="about" onNavigate={onNavigate} />

      <main>
        <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:py-24">
          <div>
            <h1 className="font-display text-5xl leading-[0.95] font-bold sm:text-6xl lg:text-7xl">
              About Pathmasiri Enterprises
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-ink">{company.tagline}</p>
            <p className="mt-5 text-lg leading-relaxed text-steel">{introduction}</p>
          </div>
          <div className="relative">
            <img src={IMG.hero} alt="Excavator working at a quarry" className="aspect-[4/3] w-full rounded-xl object-cover" />
            <div className="absolute -bottom-6 left-6 rounded-lg bg-brand px-6 py-4 sm:left-auto sm:-right-4">
              <p className="font-display text-6xl leading-none font-bold text-ink">{company.yearsExperience}+</p>
              <p className="font-display text-lg font-semibold text-ink">years of experience</p>
            </div>
          </div>
        </section>

        <section className="bg-ink text-paper">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
            <h2 className="max-w-2xl font-display text-4xl font-bold sm:text-5xl">What we stand for</h2>
            <dl className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
              {VALUES.map((v) => (
                <div key={v.title} className="border-t border-line-dark pt-6">
                  <dt className="font-display text-3xl font-semibold text-brand">{v.title}</dt>
                  <dd className="mt-3 max-w-lg text-lg leading-relaxed text-paper/75">{v.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-24">
          <img src={IMG.warehouse} alt="Spare parts warehouse" className="aspect-[4/3] w-full rounded-xl object-cover" loading="lazy" />
          <div>
            <h2 className="font-display text-4xl font-bold">The brands we work with</h2>
            <p className="mt-4 text-lg leading-relaxed text-steel">
              Our catalogue covers spare parts for the machine brands most common on Sri Lankan sites, and grows as we
              import new ranges.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {brands.map((b) => (
                <li key={b.id} className="rounded-md border border-line px-3 py-1.5 font-display text-lg font-bold tracking-wide">
                  {b.name}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => onNavigate?.('catalogue')}
                className="flex h-12 items-center justify-center gap-2 rounded-md bg-ink px-6 font-semibold whitespace-nowrap text-paper transition-colors duration-150 hover:bg-ink-3"
              >
                Browse spare parts <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate?.('contact')}
                className="h-12 rounded-md border border-line px-6 font-semibold whitespace-nowrap transition-colors duration-150 hover:border-ink"
              >
                Contact our team
              </button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  introduction:
    'For over 32 years we have imported heavy machinery spare parts and supplied industrial solutions in Sri Lanka. Contractors, plant owners and workshops rely on us to find the right part for their machine and to keep their equipment working.',
}

export const argTypes = {
  introduction: { control: 'text' },
}

const IMG = {
  hero: 'https://cdn.magicpatterns.com/patterns/generated-images/c8917c58-4cf8-43f7-abf8-648a11ec4c94.jpg',
  warehouse: 'https://cdn.magicpatterns.com/patterns/generated-images/a76e61d5-a19c-443e-a105-8af7aeaddbcd.jpg',
}

const VALUES = [
  { title: 'Experience', body: 'More than three decades in heavy machinery spare parts — we know the machines our customers run.' },
  { title: 'Reliability', body: 'Straight answers on part numbers and availability, so you can plan your maintenance with confidence.' },
  { title: 'Quality', body: 'We supply parts matched to your machine model and confirm fitment before you order.' },
  { title: 'Industrial expertise', body: 'Beyond parts — machinery supply, importing and maintenance solutions for industrial operations.' },
]
`,s=e(i(),1),c=e(n(),1),l=t(),u=Object.assign({"./index.tsx":a}),d=Object.assign({"./index.tsx":o}),f=typeof window<`u`&&window.parent!==window;if(f){let e=Object.entries(d).map(([e,t])=>({path:e.slice(2),code:t}));JSON.stringify(e)!==void 0&&window.parent.postMessage({type:`mp:frames-bundle`,files:e},`*`)}function p(){h();let e=u[`./index.tsx`]?.default,t=m(g(window.location.pathname,`/frames/`));return e?(0,l.jsx)(e,{...t,onNavigate:r}):(0,l.jsx)(_,{})}function m(e){let[t,n]=(0,s.useState)({});return(0,s.useEffect)(()=>{let t=t=>{let r=t.data;r&&r.type===`mp:frame-props`&&(e===null||r.frameId===e)&&n(r.props&&typeof r.props==`object`?r.props:{})};return window.addEventListener(`message`,t),f&&window.parent.postMessage({type:`mp:frame-props-request`,frameId:e},`*`),()=>window.removeEventListener(`message`,t)},[e]),t}function h(){(0,s.useEffect)(()=>{if(!f)return;let e=``,t=()=>{let t=document.elementFromPoint(2,2),n=``;for(;t;){let e=getComputedStyle(t).backgroundColor;if(e&&e!==`transparent`&&!/rgba\(.*,\s*0\)$/.test(e)){n=e;break}t=t.parentElement}n||=`#ffffff`,n!==e&&(e=n,window.parent.postMessage({type:`mp:frames-background`,color:n},`*`))};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[])}function g(e,t){let n=e.lastIndexOf(t);if(n===-1)return null;let r=e.slice(n+t.length).split(`/`)[0];if(!r)return null;try{return decodeURIComponent(r)}catch{return r}}function _(){return(0,l.jsx)(`div`,{"data-mp-placeholder":!0,className:`min-h-full w-full bg-slate-50`})}var v=document.getElementById(`root`);v&&c.createRoot(v).render((0,l.jsx)(p,{}));