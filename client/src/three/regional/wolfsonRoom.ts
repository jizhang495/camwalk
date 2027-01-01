import type { Kit } from '../kit'

export type CollegeRoom = 'study' | 'office' | 'table'

/** A private room glimpsed through one window, centred behind the opening at x. */
export function collegeRoom(k: Kit, x: number, use: CollegeRoom, cool: boolean, hand: number) {
  k.at(x, 0, 0, 0, () => {
    const oak = 'matte:#966d47'
    const paint = cool ? '#8a8a7e' : '#958978'
    k.box(0, 1.43, -3.16, 2.66, 2.86, 0.08, paint)
    for (const side of [-1, 1]) k.box(side * 1.29, 1.43, -1.63, 0.08, 2.86, 3, paint)
    k.box(0, 2.76, -1.63, 2.58, 0.09, 3, '#c6c2b7')
    k.box(0, 0.03, -1.63, 2.58, 0.09, 3, '#74665a')
    if (use === 'table') {
      k.box(0, 0.81, -1.66, 1.72, 0.076, 0.92, oak)
      for (const side of [-1, 1]) {
        k.box(side * 0.69, 0.45, -1.66, 0.08, 0.72, 0.82, oak)
        k.box(side * 0.41, 0.84, -2.27, 0.56, 0.61, 0.078, cool ? '#596877' : '#895947')
      }
      k.box(0, 1.71, -3.09, 1.46, 0.87, 0.04, '#483929')
      k.box(0, 1.71, -3.06, 1.37, 0.79, 0.03, '#c4c5bb')
      k.box(-0.28, 0.89, -1.69, 0.33, 0.08, 0.28, '#687775', 0, 0.12)
      return
    }
    if (use === 'office') {
      k.box(-0.02, 1.15, -0.89, 0.07, 0.52, 0.07, '#434342')
      k.box(-0.02, 1.22, -0.87, 0.61, 0.36, 0.04, '#35373b')
    }
    // A notebook, reading lamp and a couple of cards pinned above the desk.
    k.box(0.08 * hand, 0.896, -0.63, 0.31, 0.028, 0.23, cool ? '#865649' : '#4b6461', 0, 0.17 * hand)
    k.cyl(0.53 * hand, 0.905, -0.6, 0.096, 0.096, 0.04, '#42413d', 8)
    k.box(-0.71 * hand, 1.98, -3.075, 0.66, 0.56, 0.04, cool ? '#815f4b' : '#6e7165')
    k.box(-0.79 * hand, 2.03, -3.04, 0.25, 0.27, 0.016, '#ddd5bc', 0, 0, 0.07)
    k.box(-0.556 * hand, 1.93, -3.04, 0.145, 0.18, 0.017, cool ? '#9da9ac' : '#afa173', 0, 0, -0.13)
    k.box(0.43 * hand, 0.85, -0.72, 1.48, 0.065, 0.67, oak)
    k.box(0.93 * hand, 0.46, -0.72, 0.42, 0.76, 0.61, oak)
    k.box(-0.25 * hand, 0.46, -0.72, 0.06, 0.76, 0.61, oak)
    k.box(0.19 * hand, 1.04, -1.35, 0.49, 0.58, 0.09, cool ? '#505f68' : '#7d4e44')
    k.box(0.19 * hand, 0.65, -1.16, 0.49, 0.2, 0.5, '#574b44')
    k.rod(0.53 * hand, 0.88, -0.6, 0.53 * hand, 1.21, -0.6, 0.017, '#383635', 5)
    k.rod(0.53 * hand, 1.21, -0.6, 0.53 * hand, 1.39, -0.6, 0.125, cool ? '#cfbf93' : '#d6d7cf')
    k.box(0.24 * hand, 1.54, -2.95, 1.75, 0.048, 0.32, oak)
    const books = ['#465268', '#b29671', '#8e5443', '#dfd2b6', '#4c6560']
    books.forEach((finish, i) => {
      const height = 0.23 + (i % 3) * 0.055
      k.box((0.68 - i * 0.122) * hand, 1.56 + height / 2, -2.94, 0.114, height, 0.21, finish)
    })
  })
}
