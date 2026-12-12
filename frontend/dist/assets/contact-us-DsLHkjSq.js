import{E as e,h as t,t as n,u as r,w as i}from"./client-Dz_yn6CZ.js";import{n as a}from"./iJ3TjZeJE8QRCYTXwbkLuS.frame-Bax-UrBd.js";var o=`import React from 'react'

import type { Navigate } from '../shared/app/routes'
import { SiteHeader } from '../shared/components/layout/SiteHeader'
import { SiteFooter } from '../shared/components/layout/SiteFooter'
import { InquiryForm } from '../shared/features/inquiries/components/InquiryForm'
import { ContactDetails } from '../shared/features/inquiries/components/ContactDetails'

type Props = Omit<Partial<typeof args>, 'inquiry'> & { inquiry?: string[]; onNavigate?: Navigate }

export default function Contact(props: Props) {
  const p = { ...args, ...props }
  const { phone, whatsapp, email, address, onNavigate } = p

  return (
    <div className="min-h-full bg-mist">
      <SiteHeader active="contact" onNavigate={onNavigate} />

      <main className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <h1 className="font-display text-5xl font-bold sm:text-6xl">Contact Us</h1>
        <p className="mt-3 max-w-xl text-lg text-steel">
          Send your machine model or part numbers. The fastest way to reach us is WhatsApp.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <section className="rounded-xl bg-paper p-6 sm:p-8" aria-labelledby="inquiry-heading">
            <InquiryForm
              sent={p.state === 'sent'}
              initialParts={p.inquiry ?? NONE}
              whatsappNumber={whatsapp}
              onBrowse={() => onNavigate?.('catalogue')}
            />
          </section>
          <ContactDetails phone={phone} whatsapp={whatsapp} email={email} address={address} />
        </div>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  state: 'default',
  inquiry: [],
  phone: '+94 70 283 8356',
  whatsapp: '94702838356',
  email: 'pathmasirient@yahoo.com',
  address: 'Sri Lanka',
}

export const argTypes = {
  state: { control: 'radio', options: ['default', 'sent'] },
  phone: { control: 'text' },
  whatsapp: { control: 'text' },
  email: { control: 'text' },
  address: { control: 'text' },
}

const NONE: string[] = []
`,s=e(i(),1),c=e(n(),1),l=t(),u=Object.assign({"./index.tsx":a}),d=Object.assign({"./index.tsx":o}),f=typeof window<`u`&&window.parent!==window;if(f){let e=Object.entries(d).map(([e,t])=>({path:e.slice(2),code:t}));JSON.stringify(e)!==void 0&&window.parent.postMessage({type:`mp:frames-bundle`,files:e},`*`)}function p(){h();let e=u[`./index.tsx`]?.default,t=m(g(window.location.pathname,`/frames/`));return e?(0,l.jsx)(e,{...t,onNavigate:r}):(0,l.jsx)(_,{})}function m(e){let[t,n]=(0,s.useState)({});return(0,s.useEffect)(()=>{let t=t=>{let r=t.data;r&&r.type===`mp:frame-props`&&(e===null||r.frameId===e)&&n(r.props&&typeof r.props==`object`?r.props:{})};return window.addEventListener(`message`,t),f&&window.parent.postMessage({type:`mp:frame-props-request`,frameId:e},`*`),()=>window.removeEventListener(`message`,t)},[e]),t}function h(){(0,s.useEffect)(()=>{if(!f)return;let e=``,t=()=>{let t=document.elementFromPoint(2,2),n=``;for(;t;){let e=getComputedStyle(t).backgroundColor;if(e&&e!==`transparent`&&!/rgba\(.*,\s*0\)$/.test(e)){n=e;break}t=t.parentElement}n||=`#ffffff`,n!==e&&(e=n,window.parent.postMessage({type:`mp:frames-background`,color:n},`*`))};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[])}function g(e,t){let n=e.lastIndexOf(t);if(n===-1)return null;let r=e.slice(n+t.length).split(`/`)[0];if(!r)return null;try{return decodeURIComponent(r)}catch{return r}}function _(){return(0,l.jsx)(`div`,{"data-mp-placeholder":!0,className:`min-h-full w-full bg-slate-50`})}var v=document.getElementById(`root`);v&&c.createRoot(v).render((0,l.jsx)(p,{}));