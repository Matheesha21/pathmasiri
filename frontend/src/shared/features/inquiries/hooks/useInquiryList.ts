import { useState } from 'react'

/** The parts a customer has collected to enquire about. */
export function useInquiryList(initial: string[] = []) {
  const [items, setItems] = useState<string[]>(initial)
  return {
    items,
    has: (pn: string) => items.includes(pn),
    toggle: (pn: string) => setItems((l) => (l.includes(pn) ? l.filter((x) => x !== pn) : [...l, pn])),
    addMany: (pns: string[]) => setItems((l) => [...new Set([...l, ...pns])]),
    remove: (pn: string) => setItems((l) => l.filter((x) => x !== pn)),
    set: setItems,
  }
}
