import { shop, type Shop } from './retailTypes'

// First-floor units on w1539977595. Keep the side windows over the
// square and the Church Walk bridge outside the shop entrances.
const apparel = { kind: 'fashion', level: 1, opening: 1.9, head: 2.64 } as const
export const ellis = shop({
  ...apparel,
  id: 'yard-upper-ellis',
  name: 'Ellis Brigham',
  wing: 'yard',
  x: 78.4,
  s: 87.9,
  yaw: Math.PI,
  width: 11.36,
  depth: 9.5,
})
export const outdoorBay = shop({
  ...apparel,
  id: 'yard-upper-outdoor',
  name: '',
  wing: 'yard',
  x: 89.005,
  s: 87.9,
  yaw: Math.PI,
  width: 9.33,
  depth: 8,
})
// The upper landing turns onto New Look at n14028804609.
export const newLookBay = shop({
  ...apparel,
  id: 'yard-upper-new-look',
  name: 'New Look',
  wing: 'yard',
  x: 115.75,
  s: 94.15,
  yaw: -Math.PI / 2,
  width: 12.24,
  depth: 10,
  door: -1.97,
  head: 2.35,
})
// Upper Sports Direct w1540999935 returns along the east gallery.
export const sportsBay = shop({
  ...apparel,
  id: 'yard-upper-sports',
  name: 'Sports Direct',
  wing: 'church',
  x: 103.25,
  s: 65.1,
  yaw: -Math.PI / 2,
  width: 7.54,
  depth: 9,
  door: -1.83,
})

export const yardUpperRetail: Shop[] = [ellis, outdoorBay, newLookBay, sportsBay]
