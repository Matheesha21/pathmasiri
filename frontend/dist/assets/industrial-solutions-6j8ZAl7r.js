import{E as e,h as t,t as n,u as r,w as i}from"./client-Dcjfynvk.js";import{n as a}from"./pWjpFpfe5a3iXtZ8h8rjrz.frame-CMHjDWTy.js";var o=`import React from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'

import { SiteHeader } from '../shared/components/layout/SiteHeader'
import { SiteFooter } from '../shared/components/layout/SiteFooter'
import { whatsappLink } from '../shared/features/inquiries/services/inquiryService'
import type { Navigate, PageId } from '../shared/app/routes'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Solutions(props: Props) {
  const { headline, onNavigate } = { ...args, ...props }

  return (
    <div className="min-h-full bg-paper">
      <SiteHeader active="solutions" onNavigate={onNavigate} />

      <main>
        <section className="relative isolate overflow-hidden bg-ink">
          <img src={IMG.fleet} alt="Heavy machines parked on a site at dusk" className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-ink/70" />
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
            <h1 className="max-w-3xl font-display text-5xl leading-[0.95] font-bold text-paper sm:text-6xl lg:text-7xl">{headline}</h1>
            <p className="mt-6 max-w-xl text-lg text-paper/80">
              From a single filter to sourcing equipment for a new project — one partner for keeping heavy machinery
              productive.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="space-y-20 lg:space-y-28">
            {SOLUTIONS.map((s, i) => (
              <article key={s.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <img
                  src={s.image}
                  alt={s.alt}
                  className={\`aspect-[4/3] w-full rounded-xl object-cover \${i % 2 ? 'lg:order-2' : ''}\`}
                  loading="lazy"
                />
                <div>
                  <h2 className="font-display text-4xl font-bold sm:text-5xl">{s.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-steel">{s.body}</p>
                  <ul className="mt-6 grid gap-x-8 gap-y-2 border-t border-line pt-6 sm:grid-cols-2">
                    {s.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[15px]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => onNavigate?.(s.cta.page)}
                    className="mt-8 inline-flex items-center gap-2 font-semibold text-ink hover:text-brand-dark"
                  >
                    {s.cta.label} <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How ordering works — genuinely sequential */}
        <section className="bg-mist">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <h2 className="font-display text-4xl font-bold">How ordering a part works</h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
              {STEPS.map((s, i) => (
                <li key={s.title} className="relative md:pr-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-display text-lg font-bold text-paper">
                      {i + 1}
                    </span>
                    {i < STEPS.length - 1 && <span className="hidden h-px flex-1 bg-steel-light md:block" />}
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-steel">{s.body}</p>
                </li>
              ))}
            </ol>
            <a
              href={whatsappLink('Hello Pathmasiri Enterprises, I would like to discuss an industrial solution.')}
              target="_blank"
              rel="noreferrer"
              className="mt-12 inline-flex h-12 items-center gap-2 rounded-md bg-brand px-6 font-semibold whitespace-nowrap text-ink transition-colors duration-150 hover:bg-brand-dark"
            >
              <MessageCircle className="h-5 w-5" /> Start on WhatsApp
            </a>
          </div>
        </section>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  headline: 'Industrial solutions that keep your site moving.',
}

export const argTypes = {
  headline: { control: 'text' },
}

const IMG = {
  fleet: 'https://cdn.magicpatterns.com/patterns/generated-images/785f46ed-a90b-460e-9b4f-9885af616894.jpg',
  warehouse: 'https://cdn.magicpatterns.com/patterns/generated-images/a76e61d5-a19c-443e-a105-8af7aeaddbcd.jpg',
  undercarriage: 'https://cdn.magicpatterns.com/patterns/generated-images/6fa6db8a-e126-4566-be7c-e9f8af6b61e8.jpg',
  engine: 'https://cdn.magicpatterns.com/patterns/generated-images/09af6bc2-1bfb-47fd-bbb1-323ba3346692.jpg',
}

const SOLUTIONS: { title: string; body: string; image: string; alt: string; points: string[]; cta: { label: string; page: PageId } }[] = [
  {
    title: 'Spare parts importing',
    body: 'We import heavy machinery spare parts to order. Send an OEM or cross-reference part number, or just your machine model, and we source the right part.',
    image: IMG.warehouse,
    alt: 'Warehouse shelving stocked with spare parts',
    points: ['Filters for every service interval', 'Engine and transmission parts', 'Hydraulic and electrical components', 'Undercarriage parts'],
    cta: { label: 'Search the catalogue', page: 'catalogue' },
  },
  {
    title: 'Machinery supply',
    body: 'Support sourcing heavy machinery for construction, quarrying and plant operations across the brands we work with.',
    image: IMG.fleet,
    alt: 'Excavators and wheel loaders on a gravel yard',
    points: ['Excavators', 'Wheel loaders', 'Construction plant', 'Brand-specific sourcing'],
    cta: { label: 'Discuss your requirement', page: 'contact' },
  },
  {
    title: 'Industrial equipment',
    body: 'Equipment and components for industrial and site operations, sourced alongside your machinery parts.',
    image: IMG.engine,
    alt: 'Diesel engine parts on a grey background',
    points: ['Engine components', 'Hydraulic equipment', 'Electrical components', 'Workshop consumables'],
    cta: { label: 'Send an inquiry', page: 'contact' },
  },
  {
    title: 'Maintenance solutions',
    body: 'Keep machines working between services. We match the full set of filters and wear parts for your model so they arrive together.',
    image: IMG.undercarriage,
    alt: 'Close-up of an excavator crawler undercarriage',
    points: ['Service-kit matching by model', 'Undercarriage wear parts', 'Planned maintenance supply', 'Fleet part lists'],
    cta: { label: 'Find parts by model', page: 'brands' },
  },
]

const STEPS = [
  { title: 'Send your machine', body: 'Brand, model and serial number — or the part number you have.' },
  { title: 'We match the part', body: 'Our team confirms the correct part number and compatibility.' },
  { title: 'Quote & confirm', body: 'You receive a quotation and confirm the order.' },
  { title: 'Supply', body: 'We supply from stock or import the part for you.' },
]
`,s=e(i(),1),c=e(n(),1),l=t(),u=Object.assign({"./index.tsx":a}),d=Object.assign({"./index.tsx":o}),f=typeof window<`u`&&window.parent!==window;if(f){let e=Object.entries(d).map(([e,t])=>({path:e.slice(2),code:t}));JSON.stringify(e)!==void 0&&window.parent.postMessage({type:`mp:frames-bundle`,files:e},`*`)}function p(){h();let e=u[`./index.tsx`]?.default,t=m(g(window.location.pathname,`/frames/`));return e?(0,l.jsx)(e,{...t,onNavigate:r}):(0,l.jsx)(_,{})}function m(e){let[t,n]=(0,s.useState)({});return(0,s.useEffect)(()=>{let t=t=>{let r=t.data;r&&r.type===`mp:frame-props`&&(e===null||r.frameId===e)&&n(r.props&&typeof r.props==`object`?r.props:{})};return window.addEventListener(`message`,t),f&&window.parent.postMessage({type:`mp:frame-props-request`,frameId:e},`*`),()=>window.removeEventListener(`message`,t)},[e]),t}function h(){(0,s.useEffect)(()=>{if(!f)return;let e=``,t=()=>{let t=document.elementFromPoint(2,2),n=``;for(;t;){let e=getComputedStyle(t).backgroundColor;if(e&&e!==`transparent`&&!/rgba\(.*,\s*0\)$/.test(e)){n=e;break}t=t.parentElement}n||=`#ffffff`,n!==e&&(e=n,window.parent.postMessage({type:`mp:frames-background`,color:n},`*`))};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[])}function g(e,t){let n=e.lastIndexOf(t);if(n===-1)return null;let r=e.slice(n+t.length).split(`/`)[0];if(!r)return null;try{return decodeURIComponent(r)}catch{return r}}function _(){return(0,l.jsx)(`div`,{"data-mp-placeholder":!0,className:`min-h-full w-full bg-slate-50`})}var v=document.getElementById(`root`);v&&c.createRoot(v).render((0,l.jsx)(p,{}));