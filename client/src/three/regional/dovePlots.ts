import { frameAt } from './solidSpans'
import type { Quad } from './yardPlan'

// Metres from the elbow on w500806080. Positive depth is towards
// the school. The front, return and shutter widths at No. 1 are
// fitted to the haart plan, garage opening and two ridge heights.
// https://www.onthemarket.com/details/20818066/#/floorplans/1
// https://www.onthemarket.com/details/20818066/#/photos/1
// The 2022 EA surface shows two further pairs with long rear gables.
// OS OpenMap Local, October 2026, independently checks the wall lines.
// Contains OS data © Crown copyright and database rights 2026.
// https://osdatahub.os.uk/downloads/open/OpenMapLocal
export const yaw = Math.atan2(77.7, 65.8)
export const at = frameAt([-949.5, 3977.8], yaw)
export const rectangle = (a: number, b: number, front: number, back: number): Quad => [
  at(a, front),
  at(b, front),
  at(b, back),
  at(a, back),
]
export const jamb = 0.253
export const rearWall = 0.232
export const garageIds = ['w694358288', 'w694358289']

function plot(id: string, n: number, start: number, front: number, width: number, parking: number) {
  const right = n % 4 === 3
  const wide = n <= 3
  const bay = start + (right ? 0 : width)
  const a = start + (right ? parking : 0)
  const eaves = wide ? 5.588 : 5.49
  const ridge = wide ? 7.978 : 7.692
  const soffit = wide ? 2.235 : 2.396
  const rear = front - (wide ? 6.206 : 5.769)
  const back = wide ? rear : front - 10.323
  const main = rectangle(a, a + width, front, rear)
  const link = rectangle(bay, bay + parking, front, rear)
  const body = rectangle(a, a + width, front, back)
  const returns: Quad[] = [body]
  if (n === 1) returns.push(link)
  else {
    // Open only to the front. The same measurements set the lintel,
    // side piers and the solid end wall in doveHouses.ts.
    returns.push(
      rectangle(bay, bay + jamb, front, rear),
      rectangle(bay + parking - jamb, bay + parking, front, rear),
      rectangle(bay + jamb, bay + parking - jamb, rear + rearWall, rear)
    )
  }
  if (wide) {
    const middle = a + (right ? 0.792 : 0.208) * width
    returns.push(rectangle(middle - 0.921, middle + 0.921, front + 0.436, front))
    const screen = a + (right ? 0.118 : 0.882) * width
    returns.push(rectangle(screen - 0.108, screen + 0.108, front + 0.751, front))
  }
  return {
    id,
    n,
    right,
    wide,
    start,
    front,
    width,
    parking,
    bay,
    a,
    eaves,
    ridge,
    soffit,
    rear,
    back,
    main,
    body,
    link,
    returns,
  }
}
export type DoveHouse = ReturnType<typeof plot>
export const houses = [
  plot('w531239966', 1, 25.663, -4.716, 8.819, 3.739),
  plot('w531239969', 3, 38.221, -4.716, 8.819, 3.672),
  plot('w531239964', 5, 55.712, -4.827, 4.848, 3.518),
  plot('w531239965', 7, 64.078, -4.827, 4.848, 3.518),
  plot('w531239967', 9, 79.034, -4.934, 4.865, 3.476),
  plot('w531239968', 11, 87.375, -4.934, 4.865, 3.476),
]
export const doveWalls = Object.fromEntries(
  houses.map((h) => {
    const parts = h.returns.map((ring) => ring.flat())
    const above: [number, number, number[]][] = []
    if (h.n !== 1) above.push([h.soffit, h.wide ? 2.864 : h.eaves, h.link.flat()])
    return [h.id, { corners: 4, parts, above }]
  })
)
