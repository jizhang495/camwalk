import type { Kit } from '../kit'
import type { Shop, ShopKind } from './retailTypes'
import { uniqloBadge } from './uniqlo'

const finishes: Record<ShopKind, [body: string, light: string, dark: string]> = {
  fashion: ['#876756', '#e5c896', '#354352'],
  shoes: ['#564a45', '#c2af97', '#333239'],
  jewels: ['#67444b', '#f5ded3', '#745f6f'],
  beauty: ['#81473f', '#e5ae9a', '#623447'],
  tech: ['#666970', '#ebe6dc', '#393d51'],
  home: ['#835d40', '#ceb094', '#847769'],
  food: ['#544539', '#bf9960', '#56414a'],
  service: ['#796957', '#c7c0ae', '#697677'],
  cinema: ['#49282b', '#b2886b', '#321e23'],
}

// Keep the recess behind a display legible from across the atrium. These
// flat shelves sit against the lining, just behind the solid cases. The
// contents of the cases can be released without exposing an empty box.
export function shelfBacking(k: Kit, shop: Shop) {
  const z = -shop.depth + 0.039
  const [body, light, dark] = finishes[shop.kind]
  const width = shop.width - 0.17
  const n = Math.min(6, Math.ceil(width / 1.6))
  const cell = width / n
  function band(l: number, r: number, y: number, h: number, tint: string) {
    k.tri([l, y, z], [r, y, z], [l, y + h, z], tint, undefined, [1, 1, 0.63])
    k.tri([r, y, z], [r, y + h, z], [l, y + h, z], tint, undefined, [1, 0.63, 0.63])
  }
  band(-width / 2, width / 2, 0.12, 0.55, body)
  for (let i = 0; i < n; i++) {
    const u = i * cell - width / 2
    for (let j = 0; j < 3; j++) {
      const y = 0.67 + j * 0.48
      const split = u + cell * (0.25 + ((i + j) % 3) * 0.19)
      const reverse = (i + j) % 2
      band(u, split, y, 0.406, reverse ? light : dark)
      band(split, u + cell, y, 0.406, reverse ? dark : light)
      band(u, u + cell, y + 0.406, 0.074, body)
    }
  }
}

// High-level lettering sits above the till or on the timber battens.
// Keep the silk-screened details on the close side of the stock budget.
const lettering: Record<string, [text: string, ink: string, serif?: boolean]> = {
  'hall-kiko': ['KIKO MILANO', '#fffdf9'],
  'hall-rituals': ['RITUALS…', '#ede2c4', true],
  'hall-miele': ['Miele', '#f7f2ed', true],
  'hall-gant': ['GANT', '#fff9e0', true],
  'hall-hollister': ['HOLLISTER', '#e6caa6', true],
  'hall-schuh': ['schuh', '#b4ed5d'],
  'court-martens': ['Dr. Martens', '#fdd450'],
  'court-fraser': ['Fraser Hart', '#fff4ec', true],
  'court-hobbs': ['HOBBS', '#fffaf3', true],
  'mall-tyrwhitt': ['CHARLES TYRWHITT', '#efe7da', true],
  'mall-mango': ['MANGO', '#26211e'],
  'mall-jd': ['JD', '#ffffff'],
  'mall-swarovski': ['SWAROVSKI', '#4c302a', true],
  'mall-tag': ['TAG Heuer', '#f4f4ee'],
  'upper-face': ['FACEGYM', '#ffffff'],
  'yard-upper-ellis': ['ELLIS BRIGHAM', '#eee6d6'],
  'yard-upper-new-look': ['NEW LOOK', '#231f24'],
  'yard-ernest': ['ERNEST JONES', '#fff2d6', true],
  'branch-lush': ['LUSH', '#fcf5da'],
  'branch-miniso': ['MINISO', '#fffdf7'],
}
export function insideSign(k: Kit, shop: Shop) {
  const z = -shop.depth + 0.055
  const y = (shop.height + 2.12) / 2
  if (shop.id === 'hall-uniqlo') {
    uniqloBadge(k, -0.49, y, z, 0.91, true)
    uniqloBadge(k, 0.49, y, z, 0.91)
    return
  }
  const label = lettering[shop.id]
  if (!label) return
  const [text, colour, serif] = label
  const h = Math.min(0.49, (shop.height - 2.45) * 0.51)
  const w = Math.min(shop.width * 0.76, h * (text.length * 0.74 + 0.27))
  k.sign(0, y, z, w, h, text, 'transparent', colour, 0, {
    font: serif ? 'Georgia,serif' : 'Arial,sans-serif',
    height: 0.94,
    weight: shop.id === 'hall-kiko' ? 400 : 700,
    tracking: 0.06,
    pixelsPerMetre: 156,
    raised: true,
  })
}
