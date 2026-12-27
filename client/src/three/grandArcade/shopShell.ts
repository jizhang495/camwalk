import { rng } from '../../art/pixel'
import { later, type Kit } from '../kit'
import { rise } from './plan'
import { shopFixtures } from './retailLayout'
import { shopPoint, shopThreshold, thresholdDepth, type Shop, type ShopKind } from './retailTypes'
import { shopLight, wallDrop } from './shopIllumination'

type Point = [number, number, number]
type Light = ReturnType<typeof shopLight>
const floor = 0.004
const brass = 'metal:#d2ad73'
const pewter = 'metal:#babbb8'
const bronze = 'metal:#6c5843'
const pale = '!#c7c2ba'
const dark = '!#343133'
const white = '!#d5d8da'

// Tones are estimates under the arcade's diffuse light. Keep the joints
// and differently cut boards in the same material as the wall panels.
const finishes = {
  limestone: ['#a69275', '#ac987f', '#a99780', '#a18f78'],
  porcelain: ['#b6a898', '#b2a595', '#b7ab9b', '#b5a797'],
  concrete: ['#817a70', '#847f76', '#7d776f', '#837e73'],
  rose: ['#ba9280', '#b48b79', '#c29c8c', '#bb9986'],
  oak: ['#96612e', '#a46b34', '#9e6937', '#a97140'],
  ash: ['#b38b61', '#b78f63', '#ac8459', '#b18759'],
  walnut: ['#764622', '#704222', '#794d2a', '#683b1d'],
  slate: ['#494849', '#454549', '#414043', '#4f4d4a'],
  velvet: ['#242531', '#272732', '#262632', '#242633'],
}
type Scheme = [finish: keyof typeof finishes, wall: string, back: string, trim: string, lid?: string]
const retail: Record<ShopKind, Scheme> = {
  fashion: ['ash', '#ece3d5', '#c19870', bronze],
  shoes: ['concrete', '#dbdad7', '#53545a', pewter],
  jewels: ['porcelain', '#efe3d2', '#b89b81', brass],
  beauty: ['porcelain', '#f6e9e5', '#bb857b', brass],
  tech: ['concrete', '#e5e5e5', '#8795a1', pewter, white],
  home: ['ash', '#ebe2d6', '#b38961', bronze],
  food: ['limestone', '#f4e4ce', '#6b473b', bronze],
  service: ['limestone', '#ece9df', '#4d8b8b', pewter],
  cinema: ['velvet', '#783a32', '#a16946', brass, '!#28262c'],
}

// Local colour and material references. The same family of cladding
// carries from the photographed windows into the estimated sales areas.
// https://www.grandarcade.co.uk/stores/
// https://www.thelionyard.co.uk/stores/
// https://www.kuoni.co.uk/stores/cambridge/
// https://www.apple.com/uk/retail/grandarcade/
// https://www.grandarcade.co.uk/stores/townhouse/
// https://www.grandarcade.co.uk/stores/tag-heuer-boutique/
const schemes: Record<string, Scheme> = {
  'hall-uniqlo': ['oak', '#fffaf0', '#eee4d3', pewter, white],
  'hall-bubble': ['porcelain', '#c8ece1', '#78bdb0', pewter],
  'hall-nobody': ['ash', '#f3e5d7', '#dcb4a6', brass],
  'hall-pandora': ['porcelain', '#efd5d8', '#cb8d9d', brass],
  'hall-kiko': ['concrete', '#e9e8ef', '#9486ab', pewter, '!#b1b0b5'],
  'hall-rituals': ['walnut', '#7b5743', '#3f332e', brass, dark],
  'hall-kuoni': ['oak', '#e0c6ad', '#bd477e', bronze],
  'hall-doughnuts': ['porcelain', '#f3ebdd', '#1e6a4e', pewter],
  'hall-hollister': ['walnut', '#414452', '#2e3241', bronze, dark],
  'hall-north': ['concrete', '#b59470', '#353536', pewter, dark],
  'hall-schuh': ['porcelain', '#ced3df', '#4b495e', pewter, white],
  'hall-miele': ['concrete', '#655e59', '#312d2c', pewter, dark],
  'hall-gant': ['oak', '#f5ebd9', '#27364e', brass, dark],
  'court-martens': ['concrete', '#75645b', '#28292c', '#ebbc3d', dark],
  'court-fraser': ['limestone', '#f2e9dd', '#598486', brass],
  'court-sunglass': ['concrete', '#efedeb', '#393639', pewter],
  'court-starbucks': ['walnut', '#a17752', '#225347', bronze, dark],
  'court-hobbs': ['ash', '#ede0d1', '#5a7671', brass],
  'court-sostrene': ['oak', '#715340', '#574634', bronze, dark],
  'court-white': ['ash', '#fffdf7', '#dfd9d0', pewter, white],
  'court-castle': ['walnut', '#f1ede5', '#35363a', bronze],
  'mall-office': ['concrete', '#e2d4c4', '#d4a88d', pewter],
  'mall-oliver': ['ash', '#e9d1b6', '#ba7256', brass],
  'mall-apple': ['porcelain', '#edecea', '#e3e1df', pewter, '!#bab6b2'],
  'mall-mango': ['limestone', '#f3dfc8', '#d1ab89', bronze],
  'mall-jd': ['slate', '#404245', '#242328', '#e8b53e', dark],
  'mall-swarovski': ['rose', '#f8dedb', '#e9aba8', brass],
  'mall-vodafone': ['porcelain', '#e8e6e1', '#b51e26', pewter, white],
  'mall-tag': ['oak', '#9a795f', '#272729', pewter, '!#c5b095'],
  'mall-beaverbrooks': ['porcelain', '#f3f0e9', '#373e49', pewter, white],
  'mall-tyrwhitt': ['oak', '#a67654', '#303546', brass, dark],
  'mall-skechers': ['concrete', '#526880', '#203956', pewter, dark],
  'mall-levis': ['oak', '#b49c82', '#7f4937', bronze],
  'mall-three': ['oak', '#f1ebe4', '#f3efe4', pewter, white],
  'upper-phase': ['ash', '#f6ebe0', '#be9a8f', brass],
  'upper-rigby': ['walnut', '#695140', '#243339', brass],
  'upper-townhouse': ['ash', '#fbede2', '#c09c86', brass],
  'upper-clinic': ['porcelain', '#efeaec', '#767583', pewter, white],
  'upper-elem': ['concrete', '#dcd6c9', '#485550', bronze],
  'upper-face': ['concrete', '#ccc0b3', '#443c39', pewter],
  'upper-electronics': ['ash', '#efe5d8', '#ab1b48', pewter, white],
  'upper-pop': ['ash', '#edeee7', '#385d8a', pewter],
  'yard-ee': ['ash', '#d9eff0', '#07888f', pewter],
  'yard-sabo': ['slate', '#e5ded4', '#373238', pewter],
  'yard-vision': ['porcelain', '#ebe4dc', '#b52342', pewter],
  'yard-holland': ['oak', '#d8dcc6', '#51623c', bronze],
  'yard-ernest': ['limestone', '#e1d7c7', '#584a42', brass],
  'yard-hotel': ['walnut', '#664f3e', '#392b29', brass, dark],
  'yard-tiger': ['ash', '#faf7f1', '#dbd2c4', pewter, white],
  'church-cookies': ['limestone', '#fae7d9', '#d85a89', brass],
  'church-mobilise': ['concrete', '#aea9aa', '#393536', pewter],
  'church-eurochange': ['porcelain', '#e7ebea', '#224875', pewter],
  'church-specsavers': ['concrete', '#e8ece5', '#278350', pewter],
  'church-boots': ['porcelain', '#ebedf1', '#304677', pewter],
  'church-hotter': ['limestone', '#f3e1d9', '#c09783', bronze],
  'church-sports': ['concrete', '#dbdae0', '#294484', pewter, white],
  'yard-upper-ellis': ['concrete', '#a0805e', '#263343', bronze, dark],
  'yard-upper-new-look': ['ash', '#f3e4dd', '#c89fa0', pewter, white],
  'yard-upper-sports': ['concrete', '#dbdae0', '#294484', pewter, white],
  'branch-smiggle': ['porcelain', '#ffeff9', '#b85b9f', pewter, white],
  'branch-lush': ['slate', '#795a43', '#312924', bronze, dark],
  'branch-summers': ['walnut', '#923e58', '#39202e', brass, dark],
  'branch-typo': ['oak', '#b99272', '#333642', bronze],
  'branch-o2': ['concrete', '#d2e4ef', '#17528a', pewter],
  'branch-hinds': ['limestone', '#ead8c3', '#68293b', brass],
  'branch-samuel': ['porcelain', '#f3e6dd', '#a12a34', brass],
  'branch-perfume': ['porcelain', '#eddbd4', '#352b2a', bronze],
  'branch-miniso': ['porcelain', '#fff8ed', '#b02c33', pewter, white],
}

function horizontal(k: Kit, l: number, r: number, a: number, b: number, y: number, tint: string) {
  k.convexGround(
    [
      [l, -a],
      [r, -a],
      [r, -b],
      [l, -b],
    ],
    y,
    tint
  )
}

// The floor and the walkable slab split along the same diagonal. Close
// the two little wedges below the jambs as the landing becomes level.
function threshold(k: Kit, shop: Shop, tint: string, trim: string) {
  const half = shop.width / 2
  const left = shop.door - shop.opening / 2
  const right = left + shop.opening
  const offsets = shopThreshold(shop)
  const end = offsets ? thresholdDepth : 0.085
  for (const [a, b] of [
    [-half, left],
    [right, half],
  ]) {
    horizontal(k, a, b, 0, end, floor, tint)
    if (shop.level || !['yard', 'church', 'petty'].includes(shop.wing)) continue
    // A wider display at Petty Cury can stand nearly a metre above
    // the falling pavement while retaining the top of the level plinth.
    const edge = (u: number): Point => [u, rise(...shopPoint(shop, u, 0)) - shop.base, -0.01]
    const n = Math.ceil(b - a)
    for (let i = 0; i < n; i++) {
      const p = edge(a + ((b - a) * i) / n),
        q = edge(a + ((b - a) * (i + 1)) / n)
      k.tri(p, q, [q[0], floor, q[2]], tint)
      k.tri(p, [q[0], floor, q[2]], [p[0], floor, p[2]], tint)
    }
  }
  if (!offsets) {
    horizontal(k, left, right, 0, end, floor, trim)
    return end
  }
  const p: Point = [left, floor + offsets[0], 0],
    q: Point = [right, floor + offsets[1], 0]
  const r: Point = [right, floor, -end],
    s: Point = [left, floor, -end]
  k.tri(p, q, r, tint)
  k.tri(p, r, s, tint)
  if (offsets[0]) k.tri(p, [left, floor, 0], s, trim)
  if (offsets[1]) k.tri(q, r, [right, floor, 0], trim)
  return end
}

function* paving(k: Kit, shop: Shop, [finish, , , trim]: Scheme, light: Light) {
  const { width, depth } = shop
  const next = rng(Math.round(width * 100 + depth * 1000 + shop.s * 200))
  const wood = finish === 'oak' || finish === 'ash' || finish === 'walnut'
  const carpet = finish === 'velvet'
  const start = threshold(k, shop, finishes[finish][0], trim)
  const half = width / 2
  const cols = Math.max(1, Math.round(width / (wood ? 0.36 : carpet ? 0.42 : 0.88)))
  const rows = Math.max(1, Math.round((depth - start) / 0.88))
  const pitch = (depth - start) / rows
  const fixtures = shopFixtures(shop)
  const kiko = shop.id === 'hall-kiko'
  const wallShade = kiko ? 0.09 : shop.id === 'mall-apple' ? 0.34 : 0.76
  horizontal(k, -half, half, start, depth, -0.003, wood || carpet ? '#583722' : '#5b5347')
  let faces = 0
  for (let i = 0; i < cols; i++) {
    // Everyman's walnut lounge flanks the patterned runner.
    // https://www.everymancinema.com/venues-list/g02am-everyman-cambridge/
    const lounge = carpet && Math.abs(width * ((i + 0.5) / cols - 0.5) - shop.door) > shop.opening / 2
    const colours = lounge ? finishes.walnut : finishes[finish]
    const edge = carpet && !lounge ? 0 : 0.0016
    const l = width * (i / cols - 0.5) + edge
    const r = width * ((i + 1) / cols - 0.5) - edge
    // The wash beneath KIKO's cases falls within the outermost tile.
    // Sample the luminous toe kick without inserting another grout line.
    // https://kiko-stores.kikocosmetics.com/en-gb/united-kingdom/cambridge
    const cuts = [l]
    if (kiko && i === 0) cuts.push(-half + 0.46, -half + 0.55, -half + 0.72)
    if (kiko && i === cols - 1) cuts.push(half - 0.72, half - 0.55, half - 0.46)
    cuts.push(r)
    const nearby = fixtures.filter((f) => Math.abs(f.u - (l + r) / 2) < (f.width + r - l) / 2 + 0.66)
    function shade(x: number, d: number) {
      let shadow = 1
      for (const f of nearby) {
        const dx = Math.max(0, Math.abs(f.u - x) - f.width / 2)
        const dz = Math.max(0, Math.abs(f.d - d) - f.depth / 2)
        const strength = f.kind === 'wall' ? wallShade : 0.76
        shadow = Math.min(shadow, 1 - strength / (1 + 15 * (dx * dx + dz * dz)))
      }
      return light.floor(x, d) * shadow
    }
    for (let d = start; d < depth - 0.001; ) {
      const step = wood || lounge ? (d === start ? 0.68 + next(1.35) : 2.1) : pitch
      const stop = d + step + 0.38 > depth ? depth : d + step
      const pieces = wood && stop - d > 1.45 ? 2 : 1
      const tint = colours[Math.floor(next(colours.length))]
      for (let j = 0; j < pieces; j++) {
        const a = d + ((stop - d) * j) / pieces + (j === 0 ? edge : 0)
        const b = d + ((stop - d) * (j + 1)) / pieces - (j === pieces - 1 ? edge : 0)
        for (let index = 1; index < cuts.length; index++) {
          const x = cuts[index - 1],
            u = cuts[index]
          const p: Point = [x, floor, -a],
            q: Point = [u, floor, -b]
          const near = shade(x, a),
            far = shade(u, b)
          k.tri(p, [u, floor, -a], q, tint, undefined, [near, shade(u, a), far])
          k.tri(p, q, [x, floor, -b], tint, undefined, [near, far, shade(x, b)])
          faces++
        }
      }
      d = stop
    }
    if (faces >= 56) {
      faces = 0
      yield
    }
  }
}

// Twin inlays continue past the window plinths. The foyer's striped
// entrance mat gives way to gold lozenges woven into blue carpet.
function inlay(k: Kit, shop: Shop, trim: string) {
  const cinema = shop.kind === 'cinema'
  const start = cinema ? 1.26 : thresholdDepth
  const stop = shop.depth - 0.55
  const half = shop.opening * 0.41
  for (const side of [-1, 1])
    for (const offset of [0, 0.06]) {
      const x = shop.door + side * (half - offset)
      horizontal(k, x - 0.009, x + 0.009, start, stop, floor + 0.003, trim)
    }
  if (!cinema) return
  const count = Math.round(shop.depth / 1.12)
  const step = (stop - start) / count
  for (let i = 0; i < count; i++) {
    const mid = start + (i + 0.5) * step
    for (const side of [-1, 1])
      for (const end of [-1, 1]) {
        const x = shop.door + side * (half - 0.2)
        const d = mid + end * (step / 2 - 0.04)
        const a: Point = [shop.door, floor + 0.003, -d]
        const c: Point = [x, floor + 0.003, -mid]
        k.tri(a, c, [x - side * 0.046, a[1], -mid], '#b98d4e')
        k.tri(a, [x - side * 0.046, a[1], -mid], [shop.door, a[1], -d + end * 0.024], '#b98d4e')
      }
  }
}

function* ceiling(k: Kit, shop: Shop, tint: string, light: Light) {
  const { width, depth, height } = shop
  const spots = shop.id === 'hall-kiko'
  const cols = spots ? 4 * light.cols : Math.ceil(width / 1.1),
    rows = spots ? 4 * light.rows : Math.ceil(depth / 1.1)
  const w = width / cols,
    d = depth / rows
  for (let i = 0; i < cols; i++) {
    const x = i * w - width / 2
    for (let j = 0; j < rows; j++) {
      const s = j * d
      const a: Point = [x, height, -s],
        c: Point = [x + w, height, -s - d]
      const near = light.ceiling(x, s),
        far = light.ceiling(x + w, s + d)
      k.tri(a, [x, height, -s - d], c, tint, undefined, [near, light.ceiling(x, s + d), far])
      k.tri(a, c, [x + w, height, -s], tint, undefined, [near, far, light.ceiling(x + w, s)])
    }
    if (i % 6 === 5 && i + 1 < cols) yield
  }
}

function panel(k: Kit, l: number, r: number, lo: number, hi: number, z: number, tint: string) {
  const a: Point = [l, lo, z],
    c: Point = [r, hi, z]
  k.tri(a, [r, lo, z], c, tint)
  k.tri(a, c, [l, hi, z], tint)
}

// Each wall uses its own local X axis for continuous metre-scale UVs.
// The return profiles stop short of the merchandisers' 70 mm setback.
function lining(k: Kit, shop: Shop, [, wall, back, trim]: Scheme, light: Light, side: number) {
  const half = shop.width / 2 - 0.018,
    rear = shop.depth - 0.018
  const { height: h } = shop
  const width = side ? rear : half * 2
  // The lower ceilings at Apple and KIKO leave just a narrow wash
  // above the cases. Follow each light with four samples across its bay.
  const apple = shop.id === 'mall-apple'
  const wash = apple || shop.id === 'hall-kiko'
  const count = wash ? 4 * (side ? light.rows : Math.max(2, light.cols)) : Math.ceil(width / 1.14)
  const bands = wash ? [0.118, h - wallDrop, h - 1.06, h - 0.67, h - 0.35] : [0.118, h - wallDrop, h - 0.67]
  if (apple) bands.push(h - 0.22)
  bands.push(h)
  const tint = side ? wall : back
  const ribbed = shop.kind === 'cinema' || shop.id === 'hall-rituals' || shop.id === 'court-starbucks'
  const bay = width / count
  const joint = wash ? Math.ceil(0.8 / bay) : 1
  const edge = width / 2
  function shade(x: number, y: number) {
    return side ? light.wall(side * half, y, rear / 2 - side * x) : light.wall(x, y, rear)
  }
  function* cladding() {
    panel(k, -edge, edge, 0, 0.118, 0, trim)
    for (let i = 0; i < count; i++) {
      if (i && i % 12 === 0) yield
      const l = i * bay - edge,
        r = l + bay
      for (let j = 1; j < bands.length; j++) {
        const low = bands[j - 1],
          high = bands[j]
        const a: Point = [l, low, 0],
          c: Point = [r, high, 0]
        const bottom = shade(l, low),
          top = shade(r, high)
        k.tri(a, [r, low, 0], c, tint, undefined, [bottom, shade(r, low), top])
        k.tri(a, c, [l, high, 0], tint, undefined, [bottom, top, shade(l, high)])
      }
      if (i && i % joint === 0 && (ribbed || !side || shop.kind === 'tech'))
        panel(k, l - 0.006, l + 0.006, 0.118, h, 0.008, apple ? '#a39f99' : trim)
    }
    panel(k, -edge, edge, h - 0.143, h - 0.117, 0.014, trim)
    if (ribbed) {
      const n = Math.round(width / 0.162)
      for (let i = 0; i < n; i++) {
        if (i % 60 === 0) yield
        const x = ((i + 0.5) * width) / n - edge
        panel(k, x - 0.027, x + 0.027, 2.31, h - 0.143, 0.011, shop.kind === 'cinema' ? '#653329' : '#aa7653')
      }
    }
  }
  k.at(side * half, 0, side ? -rear / 2 : -rear, (-side * Math.PI) / 2, () => later(k, cladding))
}

export function shopShell(k: Kit, shop: Shop, night: boolean) {
  const style = schemes[shop.id] ?? retail[shop.kind]
  const [, wall, , trim, lid = pale] = style
  const light = shopLight(shop, night)
  const half = shop.width / 2 - 0.018,
    h = shop.height
  later(k, () => paving(k, shop, style, light))
  if (shop.kind === 'jewels' || shop.kind === 'cinema') inlay(k, shop, trim)
  later(k, () => ceiling(k, shop, lid, light))
  for (const side of [-1, 1, 0]) lining(k, shop, style, light, side)
  // Return the lintel behind the glazed fascia, above the sliding leaves.
  k.at(0, 0, -0.32, Math.PI, () => {
    panel(k, -half, half, h - 0.18, h, 0, wall)
    panel(k, -half, half, h - 0.18, h - 0.151, 0.008, trim)
    horizontal(k, -half, half, 0.32, 0, h - 0.18, wall)
  })
}
