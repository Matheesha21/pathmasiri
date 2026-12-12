import{E as e,h as t,t as n,u as r,w as i}from"./client-Dcjfynvk.js";import{n as a}from"./cRQe3YZDHb8MUoXyAUp1aa.frame-FvGjr8is.js";var o=`import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Boxes, MessageCircle, Search, Ship, Truck, Wrench } from 'lucide-react'

import { SiteHeader } from '../shared/components/layout/SiteHeader'
import { SiteFooter } from '../shared/components/layout/SiteFooter'
import { BrandStrip } from '../shared/features/brands/components/BrandStrip'
import { company } from '../shared/config/company'
import { whatsappLink } from '../shared/features/inquiries/services/inquiryService'
import { categories } from '../shared/features/categories/data/categories'
import { catalogueStats, partCount } from '../shared/features/products/services/productService'
import type { Navigate } from '../shared/app/routes'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

const EASE = [0.23, 1, 0.32, 1] as const

export default function Home(props: Props) {
  const { headline, searchValue, onNavigate } = { ...args, ...props }
  const [q, setQ] = useState(searchValue)
  const search = (query: string) => onNavigate?.('catalogue', { query })

  const filterCats = categories.filter((c) => c.group === 'Filters')
  const partCats = categories.filter((c) => c.group === 'Machine Parts')

  return (
    <div className="min-h-full bg-paper">
      <SiteHeader active="home" onNavigate={onNavigate} />

      <main>
        {/* Hero */}
        <section className="relative isolate overflow-hidden bg-ink">
          <img src={HERO} alt="Excavator loading rock at a quarry" className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center]" />
          <div className="absolute inset-0 -z-10 bg-ink/70 lg:bg-ink/55" />
          <div className="mx-auto max-w-7xl px-5 pt-20 pb-24 sm:px-8 lg:pt-28 lg:pb-32">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="max-w-2xl"
            >
              <p className="font-display text-lg font-semibold text-brand">
                {company.yearsExperience}+ years · Heavy machinery spare parts &amp; industrial solutions
              </p>
              <h1 className="mt-4 font-display text-5xl leading-[0.95] font-bold text-paper sm:text-6xl lg:text-7xl">
                {headline}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80">{company.tagline}</p>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  search(q)
                }}
                className="mt-10 flex flex-col gap-2 rounded-lg bg-paper p-2 sm:flex-row"
                role="search"
              >
                <label className="flex min-w-0 flex-1 items-center gap-3 px-3">
                  <Search className="h-5 w-5 shrink-0 text-steel" />
                  <span className="sr-only">Search by machine model or part number</span>
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Machine model or part number — e.g. CAT 320D"
                    className="h-12 w-full min-w-0 bg-transparent text-base text-ink outline-none placeholder:text-steel"
                  />
                </label>
                <button className="h-12 rounded-md bg-brand px-6 font-semibold whitespace-nowrap text-ink transition-colors duration-150 hover:bg-brand-dark">
                  Find parts
                </button>
              </form>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-paper/70">
                <span>Try:</span>
                {['CAT 320D', 'PC200-8', 'SK200-8', 'FK-4010AB'].map((s) => (
                  <button
                    key={s}
                    onClick={() => search(s)}
                    className="rounded-full border border-paper/25 px-3 py-1 font-medium text-paper transition-colors duration-150 hover:border-brand hover:text-brand"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Introduction */}
        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[auto_1fr] lg:gap-20 lg:py-28">
          <div className="flex items-end gap-4 lg:block">
            <p className="font-display text-[120px] leading-[0.8] font-bold text-brand lg:text-[180px]">32<span className="text-ink">+</span></p>
            <p className="pb-2 font-display text-xl font-semibold text-steel lg:mt-4 lg:pb-0">years in heavy machinery</p>
          </div>
          <div className="max-w-2xl self-center">
            <h2 className="font-display text-4xl leading-tight font-bold sm:text-5xl">
              A Sri Lankan importer keeping excavators, loaders and plant working.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-steel">
              Pathmasiri Enterprises imports heavy machinery spare parts and supplies industrial solutions to
              contractors, plant owners and workshops across {company.country}. Tell us your machine and model — we
              match the right part number and source it for you.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8">
              <Stat value={catalogueStats.brands} label="Machine brands" />
              <Stat value={catalogueStats.models} label="Models cross-referenced" />
              <Stat value={catalogueStats.partNumbers} label="Filter part numbers" />
            </dl>
          </div>
        </section>

        {/* Brands */}
        <section className="border-y border-line bg-mist">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-3xl font-bold">Search parts by machine brand</h2>
              <button onClick={() => onNavigate?.('brands')} className="flex items-center gap-1.5 font-semibold text-ink hover:text-brand-dark">
                All brands &amp; models <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <BrandStrip className="mt-8" onSelect={(id) => onNavigate?.('catalogue', { brand: id })} />
          </div>
        </section>

        {/* Featured parts */}
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-bold sm:text-5xl">Spare parts we supply</h2>
            <p className="mt-4 text-lg text-steel">
              Our filter range is fully searchable by machine model today. Every other category is sourced to order —
              send us the part number or your machine details.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
            {/* Filters — the live catalogue */}
            <button
              onClick={() => onNavigate?.('catalogue')}
              className="group relative flex min-h-[460px] flex-col justify-end overflow-hidden rounded-xl bg-ink p-8 text-left"
            >
              <img src={categories[0].image} alt="" className="absolute top-0 right-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] sm:w-1/2" />
              <div className="absolute inset-0 bg-ink/75 sm:hidden" />
              <div className="relative max-w-sm">
                <span className="inline-flex items-center gap-1.5 rounded bg-cyan px-2 py-0.5 text-xs font-bold text-ink">
                  SEARCHABLE BY MODEL
                </span>
                <h3 className="mt-4 font-display text-4xl font-bold text-paper">Filters for every service</h3>
                <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1.5 text-[15px] text-paper/80">
                  {filterCats.map((c) => (
                    <li key={c.id} className="flex justify-between gap-2">
                      <span className="truncate">{c.name}</span>
                      <span className="text-paper/45 tabular-nums">{partCount(c.id)}</span>
                    </li>
                  ))}
                </ul>
                <span className="mt-8 inline-flex items-center gap-2 font-semibold text-brand">
                  Browse the filter catalogue <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                </span>
              </div>
            </button>

            {/* Other categories */}
            <div className="flex flex-col rounded-xl border border-line">
              {partCats.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => onNavigate?.('catalogue', { category: c.id })}
                  className={\`group flex flex-1 items-center gap-4 px-6 py-4 text-left transition-colors duration-150 hover:bg-mist \${i ? 'border-t border-line' : ''}\`}
                >
                  <img src={c.image} alt="" className="h-14 w-14 shrink-0 rounded-md object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl font-semibold">{c.name}</span>
                    <span className="block text-sm text-steel">Sourced to order</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-steel transition-transform duration-150 group-hover:translate-x-1 group-hover:text-ink" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="bg-ink text-paper">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.6fr] lg:py-28">
            <div>
              <h2 className="font-display text-4xl font-bold sm:text-5xl">More than parts</h2>
              <p className="mt-4 text-lg text-paper/70">Industrial solutions built around keeping your machines on site.</p>
              <button
                onClick={() => onNavigate?.('solutions')}
                className="mt-8 inline-flex h-12 items-center gap-2 rounded-md border border-paper/30 px-5 font-semibold transition-colors duration-150 hover:border-brand hover:text-brand"
              >
                Industrial solutions <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <div key={s.title} className="border-t border-line-dark pt-6">
                  <s.icon className="h-6 w-6 text-brand" />
                  <h3 className="mt-4 font-display text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-paper/70">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why choose us */}
        <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-28">
          <img src={WAREHOUSE} alt="Spare parts warehouse shelving" className="aspect-[4/3] w-full rounded-xl object-cover" />
          <div>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">Why contractors choose Pathmasiri</h2>
            <ol className="mt-10 space-y-8">
              {REASONS.map((r) => (
                <li key={r.title} className="grid grid-cols-[3px_1fr] gap-5">
                  <span className="bg-brand" />
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{r.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-steel">{r.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-brand">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl leading-tight font-bold text-ink sm:text-5xl">Need a part? Send us your machine model.</h2>
              <p className="mt-3 text-lg text-ink/80">We’ll confirm the right part number and availability.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink('Hello Pathmasiri Enterprises, I need a spare part for my machine. Model: ')}
                target="_blank"
                rel="noreferrer"
                className="flex h-13 items-center justify-center gap-2 rounded-md bg-ink px-6 font-semibold whitespace-nowrap text-paper transition-colors duration-150 hover:bg-ink-3"
              >
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
              </a>
              <button
                onClick={() => onNavigate?.('contact')}
                className="flex h-13 items-center justify-center rounded-md border-2 border-ink px-6 font-semibold whitespace-nowrap text-ink transition-colors duration-150 hover:bg-ink hover:text-paper"
              >
                Send an inquiry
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
  headline: 'Heavy machinery parts, matched to your machine.',
  searchValue: '',
}

export const argTypes = {
  headline: { control: 'text' },
  searchValue: { control: 'text' },
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <dt className="sr-only">{label}</dt>
      <dd className="font-display text-4xl font-bold tabular-nums">{value}</dd>
      <dd className="mt-1 text-sm leading-snug text-steel">{label}</dd>
    </div>
  )
}

const HERO = 'https://cdn.magicpatterns.com/patterns/generated-images/c8917c58-4cf8-43f7-abf8-648a11ec4c94.jpg'
const WAREHOUSE = 'https://cdn.magicpatterns.com/patterns/generated-images/a76e61d5-a19c-443e-a105-8af7aeaddbcd.jpg'

const SERVICES = [
  { icon: Boxes, title: 'Spare parts supply', body: 'Filters, engine, hydraulic, electrical, undercarriage and transmission parts for major machine brands.' },
  { icon: Ship, title: 'Parts importing', body: 'Parts we don’t hold are imported to order against your part number or machine model.' },
  { icon: Truck, title: 'Machinery supply', body: 'Support sourcing heavy machinery and industrial equipment for your projects.' },
  { icon: Wrench, title: 'Maintenance support', body: 'Service-interval parts matched by model, so the right filters arrive together.' },
]

const REASONS = [
  { title: \`\${company.yearsExperience}+ years of experience\`, body: 'Three decades working with heavy machinery owners and operators in Sri Lanka.' },
  { title: 'Parts matched by model', body: 'Search your machine and see every compatible filter part number in one place.' },
  { title: 'Seven major brands covered', body: 'CAT, Komatsu, Doosan, Volvo, Sumitomo, Kobelco and Hitachi — with more being added.' },
  { title: 'Fast answers on WhatsApp', body: 'Send a model or part number and get a direct reply from our team.' },
]
`,s=e(i(),1),c=e(n(),1),l=t(),u=Object.assign({"./index.tsx":a}),d=Object.assign({"./index.tsx":o}),f=typeof window<`u`&&window.parent!==window;if(f){let e=Object.entries(d).map(([e,t])=>({path:e.slice(2),code:t}));JSON.stringify(e)!==void 0&&window.parent.postMessage({type:`mp:frames-bundle`,files:e},`*`)}function p(){h();let e=u[`./index.tsx`]?.default,t=m(g(window.location.pathname,`/frames/`));return e?(0,l.jsx)(e,{...t,onNavigate:r}):(0,l.jsx)(_,{})}function m(e){let[t,n]=(0,s.useState)({});return(0,s.useEffect)(()=>{let t=t=>{let r=t.data;r&&r.type===`mp:frame-props`&&(e===null||r.frameId===e)&&n(r.props&&typeof r.props==`object`?r.props:{})};return window.addEventListener(`message`,t),f&&window.parent.postMessage({type:`mp:frame-props-request`,frameId:e},`*`),()=>window.removeEventListener(`message`,t)},[e]),t}function h(){(0,s.useEffect)(()=>{if(!f)return;let e=``,t=()=>{let t=document.elementFromPoint(2,2),n=``;for(;t;){let e=getComputedStyle(t).backgroundColor;if(e&&e!==`transparent`&&!/rgba\(.*,\s*0\)$/.test(e)){n=e;break}t=t.parentElement}n||=`#ffffff`,n!==e&&(e=n,window.parent.postMessage({type:`mp:frames-background`,color:n},`*`))};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[])}function g(e,t){let n=e.lastIndexOf(t);if(n===-1)return null;let r=e.slice(n+t.length).split(`/`)[0];if(!r)return null;try{return decodeURIComponent(r)}catch{return r}}function _(){return(0,l.jsx)(`div`,{"data-mp-placeholder":!0,className:`min-h-full w-full bg-slate-50`})}var v=document.getElementById(`root`);v&&c.createRoot(v).render((0,l.jsx)(p,{}));