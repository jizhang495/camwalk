import { mallFar, mallNear } from './plan'
import { shop, type Shop, type ShopKind } from './retailTypes'
import { galleryDepth } from './upperGalleries'

// First-floor units w1539497715–28. Keep each bay's glazing, threshold
// and shop in the same local frame on the two splayed gallery edges.
type Window = 'phase' | 'rigby' | 'townhouse' | 'clinic' | 'elem' | 'face' | 'electronics' | 'pop' | 'gifts'
type Run =
  | [end: number, bay: 'paper' | 'teal']
  | [end: number, bay: Window | 'cinema', name: string, kind: ShopKind, depth: number]

function row(start: number, side: number, run: Run[]) {
  const edge = side > 0 ? mallFar : mallNear
  return run.map(([end, bay, name, kind, depth]) => {
    const x = (start + end) / 2
    const ds = edge(end) - edge(start)
    const yaw = Math.atan2(ds, end - start) + (side < 0 ? Math.PI : 0)
    const s = edge(x) + side * galleryDepth
    const pier = bay === 'gifts' ? 0.371 : 0.198
    const span = Math.hypot(end - start, ds) - 2 * pier
    start = end
    // The cinema curtains continue over the North escalator well.
    // At the far end of the gift shop the left wall must finish before
    // x=71.8. Fit the room to that side while keeping the door centred
    // on the full glass frontage.
    const width = bay === 'cinema' ? 24.8 : bay === 'gifts' ? span / 2 + 1.47 : span
    const door = bay === 'gifts' ? (width - span) / 2 : 0
    const room =
      kind && name !== undefined && depth
        ? shop({
            id: 'upper-' + bay,
            name,
            kind,
            wing: 'mall',
            level: 1,
            x: x - door * Math.cos(yaw),
            s: s - door * Math.sin(yaw),
            yaw,
            width,
            depth,
            door,
            opening: bay === 'cinema' ? 2.59 : width > 6 ? 1.88 : 1.58,
            head: bay === 'cinema' || bay === 'rigby' ? 2.215 : 2.73,
          })
        : undefined
    return { bay, room, x, s, yaw, pier, span }
  })
}

export const upperBays = [
  ...row(12, 1, [
    [19.56, 'phase', 'Phase Eight', 'fashion', 8.5],
    [28.56, 'rigby', 'Rigby & Peller', 'fashion', 8.5],
    [37.74, 'paper'],
    [68, 'cinema', 'Everyman', 'cinema', 10],
  ]),
  ...row(24, -1, [
    [29.95, 'townhouse', 'Townhouse', 'beauty', 7],
    [36.6, 'clinic', 'Thérapie Clinic', 'beauty', 8],
    [43.4, 'elem', 'Elem Hair', 'beauty', 8],
    [49.8, 'face', 'FACEGYM', 'beauty', 8],
    [54.8, 'electronics', 'Raspberry Pi', 'tech', 8],
    [59.74, 'pop', 'Polarn O. Pyret', 'fashion', 8],
    [65.68, 'teal'],
    [72, 'gifts', '', 'home', 6],
  ]),
]

export const upperRetail: Shop[] = upperBays.flatMap(({ room }) => (room ? [room] : []))
