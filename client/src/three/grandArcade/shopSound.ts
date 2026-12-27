import type { Visitor } from './visitor'

type Report = (visitor: Visitor, seed: number) => void
let listen: Report | undefined

// The animated cast owns attendance and timing. Only the live walk
// listens, without loading the visitor rig or its routes in the mixer.
export function listenToShoppers(report: Report) {
  listen = report
  return () => {
    if (listen === report) listen = undefined
  }
}

export function reportShopper(visitor: Visitor, seed: number) {
  if (visitor.action === 'walk' && (visitor.pace ?? 0) > 0.24 && visitor.stride !== undefined)
    listen?.(visitor, seed)
}
