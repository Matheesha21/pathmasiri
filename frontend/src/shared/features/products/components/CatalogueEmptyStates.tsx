import React from 'react'

import { Button } from '../../../components/ui/Button'
import { WhatsAppButton } from '../../../components/shared/WhatsAppButton'

/** Shown for categories that have no listings yet — sourced to order, never invented parts. */
export function SourcedToOrder({ name, image, onInquire }: { name: string; image: string; onInquire?: () => void }) {
  return (
    <div className="mt-5 grid overflow-hidden rounded-xl bg-paper md:grid-cols-[1fr_280px]">
      <div className="p-8">
        <h2 className="font-display text-3xl font-bold">{name} are sourced to order</h2>
        <p className="mt-3 max-w-lg leading-relaxed text-steel">
          We import {name.toLowerCase()} for CAT, Komatsu, Doosan, Volvo, Sumitomo, Kobelco and Hitachi machines.
          Send your machine model and the OEM part number (if you have it) and we’ll confirm availability.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <WhatsAppButton message={`Hello Pathmasiri Enterprises, I'm looking for ${name.toLowerCase()}. Machine/model: `}>
            Ask on WhatsApp
          </WhatsAppButton>
          <Button variant="outline" size="lg" onClick={onInquire}>
            Send an inquiry form
          </Button>
        </div>
      </div>
      <img src={image} alt="" className="hidden h-full w-full object-cover md:block" />
    </div>
  )
}

export function NoResults({ query, onClear }: { query: string; onClear: () => void }) {
  return (
    <div className="mt-5 rounded-xl bg-paper p-10 text-center">
      <h2 className="font-display text-2xl font-bold">No listed parts match{query ? ` “${query}”` : ''}</h2>
      <p className="mx-auto mt-2 max-w-md text-steel">
        Our online list is growing. We can still source it — send us the model or part number.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <WhatsAppButton message={`Hello Pathmasiri Enterprises, I'm looking for: ${query}`} size="md">
          Ask on WhatsApp
        </WhatsAppButton>
        <Button variant="outline" onClick={onClear}>
          Clear search
        </Button>
      </div>
    </div>
  )
}
