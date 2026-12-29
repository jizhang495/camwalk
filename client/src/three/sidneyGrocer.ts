import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { masonry, opening, panel, sheet, stroke, type Opening, type Point } from './blocks/botolphMasonry'
import { sashWindow } from './blocks/sashWindow'
import type { Vec2 } from '../geo'
import { greenGrocer, shopStart } from './greenStreetReturn'
import { cornerGate } from './sidneyGrocerExit'
import { supermarket } from './sidneySupermarket'
import { buildingLevel, wallFooting } from './foundations'
import { paintedSheet, type Kit } from './kit'
import {
  greenStreetStart,
  grocerCorner,
  grocerEnd,
  grocerEntry,
  grocerExit,
  grocerJoin,
  grocerPiers,
  grocerRow,
  grocerWidth,
  grocerYaw,
  pierHalf,
} from './sidneyGrocerPlan'

const stock = 'stock:#b5bcc4:#928578:0.82'
const red = 'brick:#c3c9cd:#968574:0.71'
const ledge = 'honedStone:#665947'
const cream = '#e7e3d9'
const metal = 'metal:#43413b'
const shade = '#39332c'
const orange = '#f06a12'
const sides = [-1, 1]

// Each tall lower sash has two arches. The darker recess follows the
// brick arch while the white frame encloses a shallower segment of glass.
function arch(k: Kit, o: Opening, upper: boolean, bay: number) {
  const { x, w, sill, head, depth } = o,
    r = w / 2
  const spring = head - (upper ? 0.267 : r)
  const colour = upper ? '#6c5f50' : '#584e40'
  const glass = upper
    ? ['#384654', '#485568', '#464547', '#576371'][bay % 4]
    : ['#647279', '#786e61', '#647078', '#728188', '#787367', '#838576', '#5d605b'][bay]
  const finish = 'glass:' + glass
  const pane = upper ? spring - 0.081 : spring - 0.056
  const height = pane - sill,
    y = (pane + sill) / 2,
    z = -depth
  panel(k, x, (head + sill) / 2, z, w, head - sill, '#7e715e', 0.93, 0.68)
  panel(k, x, y, z + 0.009, w, height, finish, 0.97, 0.78)
  const edge = (i: number, radius: number, bottom: number, rise: number, d: number): Point => {
    const a = (i * Math.PI) / 12
    return [x + radius * Math.cos(a), bottom + rise * Math.sin(a), d]
  }
  for (let i = 0; i < 12; i++) {
    const outer = (j: number, t: number, d: number) => edge(j, r + t, spring, head - spring + t, d)
    const a = outer(i, 0, 0),
      b = outer(i + 1, 0, 0)
    // Complete the spandrels in the wall plane, keeping the brick UVs.
    if (i !== 6) k.tri(b, a, [a[0], head, 0], stock)
    if (i !== 5) k.tri(b, [a[0], head, 0], [b[0], head, 0], stock)
    sheet(k, a, b, outer(i + 1, 0, z), outer(i, 0, z), colour, 0.87, 0.37)
    const band = upper ? 0.105 : 0.161
    const brick = i % 3 === 0 ? '#776952' : '#685e4d'
    sheet(
      k,
      outer(i, 0, 0.015),
      outer(i, band, 0.015),
      outer(i + 1, band, 0.015),
      outer(i + 1, 0, 0.015),
      brick
    )
    if (i !== 0) {
      const c = outer(i, band, 0.019)
      stroke(k, a[0], a[1], c[0], c[1], 0.019, 0.011, '#9d8c74')
    }
    sheet(
      k,
      outer(i, 0, 0.042),
      outer(i, 0.044, 0.042),
      outer(i + 1, 0.044, 0.042),
      outer(i + 1, 0, 0.042),
      ledge
    )
    if (!upper) {
      const inner = (j: number, t: number, d: number) => edge(j, r - 0.057 + t, pane, 0.217 + t, d)
      k.tri([x, pane, z + 0.009], inner(i, 0, z + 0.009), inner(i + 1, 0, z + 0.009), finish)
      sheet(
        k,
        inner(i, 0, z + 0.049),
        inner(i, 0.058, z + 0.049),
        inner(i + 1, 0.058, z + 0.049),
        inner(i + 1, 0, z + 0.049),
        cream
      )
    }
  }
  if (upper) {
    // Curtains and partly open inner lights vary along the college rooms.
    const width = [0.31, 0.125, 0.46, 0.17][bay % 4]
    panel(
      k,
      x + (bay % 2 ? 1 : -1) * (r - width / 2 - 0.059),
      y,
      z + 0.014,
      width,
      height,
      '#a69f92',
      0.97,
      0.55
    )
    panel(k, x, y, z + 0.032, 0.033, height, cream)
    panel(k, x, pane - 0.033, z + 0.037, w, 0.066, cream)
    if (bay === 4 || bay === 6) panel(k, x - 0.266, y + 0.464, z + 0.023, 0.419, 0.031, '!#dfc88b')
  } else {
    if (bay === 1 || bay === 6) panel(k, x, sill + 0.514, z + 0.025, w - 0.115, 0.186, '#c9c5b5')
    // Shield-shaped keystone below the dark string course.
    sheet(
      k,
      [x - 0.087, head - 0.077, 0.071],
      [x + 0.087, head - 0.077, 0.071],
      [x + 0.151, head + 0.349, 0.071],
      [x - 0.151, head + 0.349, 0.071],
      '#9f875e'
    )
    k.tri(
      [x, head - 0.055, 0.075],
      [x + 0.106, head + 0.295, 0.075],
      [x - 0.106, head + 0.295, 0.075],
      '#483931'
    )
    k.box(x, head + 0.338, 0.039, 0.343, 0.064, 0.145, ledge)
    k.cyl(x, head + 0.168, 0.078, 0.055, 0.055, 0.027, '#715b3c', 8, Math.PI / 2)
    // Low painted sill guards, short enough to leave the sash exposed.
    for (const j of [-1, 0, 1]) k.box(x + j * (r - 0.018), sill + 0.1, 0.147, 0.029, 0.285, 0.03, cream)
    k.rod(x - r, sill + 0.183, 0.147, x + r, sill + 0.183, 0.147, 0.014, cream, 6)
  }
  for (const s of sides) k.box(x + s * (r - 0.033), y, z + 0.044, 0.066, height, 0.088, cream)
  k.box(x, y + 0.026, z + 0.058, w - 0.095, 0.069, 0.079, cream)
  k.box(x, sill + 0.041, z + 0.047, w - 0.094, 0.082, 0.077, cream)
  k.box(x, sill - 0.059, -0.044, w + 0.116, 0.119, 0.487, ledge)
}

function dormer(k: Kit, x: number) {
  // White-cheeked louvred heads sit just behind the unbroken cornice.
  k.box(x, 12.806, -1.135, 1.392, 1.049, 1.675, 'render:#e2e1db')
  panel(k, x, 12.804, -0.284, 1.231, 0.929, '#1b212a')
  k.box(x, 12.803, -0.267, 0.06, 0.987, 0.092, cream)
  for (let i = 1; i <= 6; i++) panel(k, x, 12.305 + i * 0.14, -0.275, 1.216, 0.031, '#50525a')
  for (const d of [-0.298, -1.972]) k.tri([x - 0.696, 13.32, d], [x + 0.696, 13.32, d], [x, 13.923, d], cream)
  for (const s of sides) {
    k.box(x + s * 0.36, 13.607, -1.122, 0.988, 0.071, 1.842, 'slate:#b6b6b9', 0, 0, -s * 0.711)
    k.box(x + s * 0.358, 13.556, -0.235, 0.951, 0.094, 0.077, cream, 0, 0, -s * 0.711)
  }
}

function blueBoar(k: Kit, w: number) {
  const step = w / 7
  const bays = Array.from({ length: 7 }, (_, i) => step * (i - 3))
  const lower = bays.map((x) => opening(x, 1.347, 4.213, 7.412, 0.214))
  const upper = bays.map((x) => opening(x, 1.19, 8.013, 10.52, 0.179))
  masonry(k, w, 3.99, 12.3, stock, [...lower, ...upper], '#726250')
  for (const [i, x] of bays.entries()) {
    arch(k, lower[i], false, i)
    arch(k, upper[i], true, i)
    if (i < 6) {
      panel(k, x + step / 2, 6.399, 0.013, 0.582, 0.286, '#a08a67')
      panel(k, x + step / 2, 6.399, 0.019, 0.463, 0.152, '#8a4833')
    }
    for (const s of sides) k.box(x + s * 0.707, 7.819, 0.062, 0.127, 0.132, 0.129, '#9c875f')
    if (i === 0 || i === 2 || i === 4) dormer(k, x)
  }
  for (const y of [7.911, 10.925, 12.273]) k.box(0, y, 0.052, w, 0.117, 0.25, ledge)
  // Repeating corbels and open rosettes between the two eaves bands.
  for (let i = 0; i < 14; i++) {
    const x = -w / 2 + (step * (i + 0.5)) / 2
    for (const [y, width, depth] of [
      [11.53, 0.147, 0.163],
      [11.738, 0.25, 0.235],
      [11.986, 0.349, 0.299],
    ])
      k.box(x, y, depth / 2, width, 0.236, depth, stock)
    if (i === 13) continue
    const u = x + step / 4
    k.cyl(u, 11.343, 0.031, 0.186, 0.186, 0.063, '#947e5d', 12, Math.PI / 2)
    k.cyl(u, 11.343, 0.062, 0.147, 0.147, 0.026, shade, 12, Math.PI / 2)
    for (let j = 0; j < 3; j++) {
      const dx = 0.151 * Math.sin((j * Math.PI) / 3),
        dy = 0.151 * Math.cos((j * Math.PI) / 3)
      stroke(k, u - dx, 11.343 - dy, u + dx, 11.343 + dy, 0.078, 0.029, '#a18d6f')
    }
  }
  k.cyl(-w / 2 + 0.049, 8.113, 0.09, 0.053, 0.055, 8.235, metal, 8)
  // Globe lamp on the pier between the second and third upper sashes.
  const lamp = -1.5 * step
  k.box(lamp, 9.328, 0.064, 0.147, 0.393, 0.128, metal)
  k.rod(lamp, 9.403, 0.119, lamp, 9.573, 0.987, 0.039, metal)
  k.ball(lamp, 9.58, 1.044, 0.339, 0.331, 0.339, '#b1adaa')
  k.cyl(lamp, 9.611, 1.044, 0.354, 0.354, 0.068, metal, 16)
  k.cyl(lamp, 9.765, 1.044, 0.169, 0.321, 0.237, 'enamel:#a4a8ab', 16)
}

function sideHouse(k: Kit, w: number) {
  const holes = sides.flatMap((s) => [
    opening((s * w) / 4, 1.116, 4.235, 6.584),
    opening((s * w) / 4, 1.116, 7.69, 9.938),
  ])
  masonry(k, w, 3.99, 12.3, red, holes, '#947969')
  for (const o of holes) {
    sashWindow(k, o.x, (o.head + o.sill) / 2, -o.depth, o.w, o.head - o.sill, 2, cream)
    k.box(o.x, o.sill - 0.045, -0.012, o.w + 0.14, 0.093, 0.352, cream)
    for (const s of sides)
      k.box(o.x + 0.28 * s, o.head + 0.044, 0.023, 0.58, 0.064, 0.079, cream, 0, 0, -s * 0.097)
    k.box(o.x, o.head + 0.147, 0.023, 0.11, 0.219, 0.083, cream)
  }
  for (const y of [10.711, 12.24]) k.box(0, y, 0.075, w, 0.129, 0.224, ledge)
}

function pilaster(k: Kit, x: number, half: number, base: number) {
  const w = half * 2,
    stone = 'honedStone:#a58c69'
  k.box(x, (base + 0.763) / 2, -0.067, w, 0.763 - base, 0.582, stone)
  k.box(x, 0.786, -0.045, w, 0.106, 0.529, 'honedStone:#b8a17c')
  k.box(x, 1.985, -0.044, w - 0.068, 2.323, 0.447, cream)
  for (const s of sides) k.box(x + s * (half - 0.069), 1.994, 0.188, 0.036, 2.303, 0.046, '#faf7ed')
  // Scroll-ended consoles break the otherwise continuous white fascia.
  k.box(x, 2.815, 0.209, w - 0.109, 0.407, 0.145, cream, -0.261)
  for (const [y, r] of [
    [2.613, 0.056],
    [3.009, 0.117],
  ])
    k.cyl(x, y, 0.277, r, r, w - 0.072, cream, 12, 0, 0, Math.PI / 2)
  k.box(x, 3.566, 0.169, w - 0.035, 0.838, 0.169, '#f4efe5')
  panel(k, x, 3.566, 0.258, w - 0.138, 0.643, '#d6d3cd')
  panel(k, x, 3.566, 0.263, w - 0.177, 0.604, cream)
}

// Each of the four windows opens on the same sales floor. Only the
// lower film and the opening hours board interrupt the view.
function display(k: Kit, a: number, b: number, base: number, index: number) {
  const w = b - a,
    x = (a + b) / 2
  k.box(x, (base + 0.24) / 2, -0.288, w, 0.24 - base, 0.648, metal)
  k.box(x, 3.053, -0.346, w, 0.078, 0.856, '#766b59')
  for (const u of [a, b]) k.box(u, 1.627, -0.149, 0.064, 3.017, 0.262, '#726863')
  const count = index === 3 ? 1 : 3
  for (let i = 0; i <= count; i++) k.box(a + (i * w) / count, 1.66, -0.018, 0.036, 2.904, 0.079, metal)
  if (index >= 3) {
    // The cool frosted film stops halfway up the glazing. Leave a strip
    // of the shop ceiling and the tops of fittings visible above it.
    const panelWidth = w / count
    for (let i = 0; i < count; i++) {
      const mid = a + (i + 0.5) * panelWidth
      panel(k, mid, 0.951, -0.077, panelWidth, 1.461, i === 1 ? '#557470' : '#526e6a', 0.61, 0.97)
    }
  } else if (index === 1) {
    const sign = x - 0.23
    k.box(sign, 1.65, -0.13, 1.677, 2.78, 0.028, '#b94911')
    panel(k, sign, 1.496, -0.104, 1.452, 1.852, '#292522')
    k.sign(sign, 2.675, -0.094, 1.33, 0.382, 'Sainsbury’s', '#b94911', '#fff0d3', 0, {
      weight: 400,
      border: false,
    })
    for (let i = 0; i < 7; i++) {
      const width = i % 3 === 2 ? 0.899 : 0.493
      panel(k, sign - 0.592 + width / 2, 2.192 - i * 0.2, -0.091, width, i === 0 ? 0.059 : 0.027, '#ede8d5')
    }
    for (const s of sides) panel(k, x + s * w * 0.32, 0.824, -0.061, w * 0.36, 1.185, '#405851')
  }
  panel(k, x, 1.656, 0.016, w, 2.843, 'plateGlass:#94a6a8')
}

// An original illustration of the peaches on the splayed return. The
// single small print is painted on demand, behind a separate glass pane.
function peachPrint(k: Kit, w: number) {
  const { map, onBeforeRender } = paintedSheet(512, 512, (ctx) => {
    ctx.fillStyle = '#552116'
    ctx.fillRect(0, 0, 512, 512)
    const oval = (x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient) => {
      ctx.beginPath()
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
      ctx.fillStyle = fill
      ctx.fill()
    }
    // Each whole peach has two lobes, a creased shoulder and an inset stem.
    for (const [x, y, r, angle] of [
      [36, 42, 129, -0.45],
      [255, 48, 143, 0.16],
      [492, 97, 144, -0.63],
      [116, 208, 127, 0.46],
      [338, 206, 107, -0.41],
      [490, 326, 142, 0.55],
      [46, 452, 166, 0.36],
      [406, 515, 87, -0.46],
    ]) {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(angle)
      ctx.scale(r, r)
      const skin = ctx.createRadialGradient(-0.56, -0.53, 0.085, 0, -0.15, 1.08)
      skin.addColorStop(0, '#ffda76')
      skin.addColorStop(0.31, '#e89246')
      skin.addColorStop(0.72, '#bd3423')
      skin.addColorStop(1, '#731722')
      oval(-0.18, 0, 0.79, 1, skin)
      oval(0.18, 0, 0.79, 1, skin)
      ctx.strokeStyle = '#862526'
      ctx.lineWidth = 0.038
      ctx.beginPath()
      ctx.moveTo(0, -0.9)
      ctx.bezierCurveTo(-0.225, -0.46, 0.173, -0.28, 0.078, 0.592)
      ctx.stroke()
      ctx.rotate(-0.53)
      oval(0.521, -0.787, 0.447, 0.129, '#5b662e')
      ctx.restore()
    }
    ctx.translate(265, 374)
    ctx.rotate(0.52)
    oval(3, 14, 170, 133, '#a62c23')
    const flesh = ctx.createRadialGradient(0, 0, 49, 0, 0, 162)
    flesh.addColorStop(0, '#9d3d24')
    flesh.addColorStop(0.46, '#eeb044')
    flesh.addColorStop(1, '#ffe384')
    oval(0, 0, 167, 129, flesh)
    oval(0, 0, 67, 80, '#5e2819')
    for (let i = 0; i < 41; i++) {
      const a = i * 2.4,
        r = Math.sqrt((i + 1) / 42)
      oval(55 * r * Math.cos(a), 68 * r * Math.sin(a), 3, 7, i % 3 ? '#9f5626' : '#bb7736')
    }
  })
  const paint = new MeshStandardMaterial({ map, roughness: 0.68, emissiveMap: map, emissive: 0x5e5348 })
  paint.onBeforeRender = onBeforeRender
  const mesh = new Mesh(new PlaneGeometry(w, 1.924), paint)
  mesh.position.set(w / 2, 1.091, -0.031)
  k.mountSign(mesh)
}

function entrance(k: Kit, base: number) {
  const { left, right, jamb, depth } = grocerEntry
  const span = right - left,
    centre = (right + left) / 2
  // Sit the recessed threshold just above the draped flags.
  k.box(centre, (0.144 + base) / 2, -depth / 2, span, 0.144 - base, depth, 'honedStone:#847a70')
  k.box(centre, 3.061, -depth / 2, span, 0.103, depth, '#b0a892')
  k.box(right + 0.046, 1.59, -depth / 2, 0.095, 2.96, depth, '#b9b2a4')
  const w = right - jamb,
    x = (right + jamb) / 2
  for (const u of [jamb, right]) k.box(u, 1.588, -depth - 0.022, 0.076, 2.957, 0.122, metal)
  for (const y of [0.179, 2.473, 2.952]) k.box(x, y, -depth + 0.028, w, 0.108, 0.136, metal)
  k.box(x, 2.507, -depth + 0.127, 0.216, 0.113, 0.078, '#20201e')
  for (const s of sides) {
    const u = x + s * (w / 4 - 0.016)
    panel(k, u, 1.328, -depth + 0.034, w / 2, 2.247, 'plateGlass:#9eabad')
    k.box(x + s * 0.025, 1.325, -depth + 0.064, 0.037, 2.241, 0.069, metal)
    panel(k, u, 1.119, -depth + 0.085, w / 2 - 0.073, 0.056, '#e3e1d7')
  }
  k.box(x, 2.757, -depth, w, 0.379, 0.067, 'glass:#425051')
  k.box(x, 0.154, -depth + 0.118, w, 0.022, 0.162, metal)
  const length = Math.hypot(jamb - left, depth)
  k.at(left, 0, 0, Math.atan2(depth, jamb - left), () => {
    k.box(length / 2, 1.091, -0.047, length, 1.924, 0.028, '#e8d8bd')
    peachPrint(k, length)
    for (const u of [0, length]) k.box(u, 1.58, 0, 0.062, 2.963, 0.065, metal)
    panel(k, length / 2, 1.578, 0.03, length, 2.912, 'plateGlass:#bfb6a1')
  })
}

function shopfront(k: Kit, base: number) {
  const w = grocerWidth
  k.box(w / 2, 3.572, 0.021, w, 0.886, 0.312, cream)
  for (const y of [3.132, 3.228, 3.933, 4.018]) k.box(w / 2, y, 0.095, w, 0.062, 0.362, '#f4f1e9')
  for (const [i, x] of grocerPiers.entries()) {
    const half = pierHalf(x)
    pilaster(k, x, half, base)
    if (i === grocerPiers.length - 1) break
    const end = grocerPiers[i + 1]
    if (i === 2) entrance(k, base)
    else display(k, x + half - 0.047, end - 0.152, base, i)
  }
  const x = (grocerPiers[2] + grocerPiers[3]) / 2
  panel(k, grocerPiers[2], 1.947, 0.185, 0.186, 0.255, '#e8c14b')
  for (const y of [1.92, 1.964, 2.001]) panel(k, grocerPiers[2], y, 0.19, 0.143, 0.016, '#726127')
  k.sign(x, 3.577, 0.19, 2.791, 0.626, 'Sainsbury’s', 'transparent', orange, 0, {
    weight: 700,
    height: 0.922,
    border: false,
    raised: true,
    pixelsPerMetre: 372,
  })
  const blade = grocerJoin + (grocerWidth - grocerJoin) * 0.387
  k.rod(blade, 5.109, 0, blade, 5.109, 1.264, 0.026, metal)
  k.box(blade, 4.698, 0.727, 0.085, 0.694, 1.086, orange)
  for (const s of sides)
    k.sign(blade + s * 0.045, 4.701, 0.727, 1.083, 0.69, 'Sainsbury’s', orange, '#fff3de', (s * Math.PI) / 2, {
      height: 0.31,
      border: false,
      weight: 400,
      pixelsPerMetre: 384,
    })
}

export function paintSidneyGrocer(k: Kit) {
  const [a] = grocerRow
  const base = k.scope === 'building' ? 0 : wallFooting(a, grocerEnd, buildingLevel('w13864475'), -0.16)
  k.at(a[0], 0, a[1], grocerYaw, () => {
    k.at(grocerJoin / 2, 0, 0, 0, () => sideHouse(k, grocerJoin))
    k.at((grocerJoin + grocerWidth) / 2, 0, 0, 0, () => blueBoar(k, grocerWidth - grocerJoin))
    shopfront(k, base)
    supermarket(k)
  })
}

// Sidney Street ends at the tangent of the curved window. The two
// printed cards hang behind the last two panes (Geograph 3363338).
function exit(k: Kit, w: number, base: number, top: number, wall: string) {
  const frame = 'enamel:#545954'
  const { setback, turn } = grocerExit
  const span = w - setback,
    mid = setback / 2,
    start = setback - w / 2
  k.box(0, (4 + top) / 2, -0.105, w, top - 4, 0.21, wall)
  k.at(start, 0, 0, -turn, () => {
    k.at(-setback * Math.cos(turn), 0, 0, 0, () => cornerGate(k, base))
  })
  k.box(mid, 3.586, 0.106, span, 0.839, 0.245, '#f3f1e9')
  k.box(mid, 3.995, 0.175, span, 0.103, 0.322, 'metal:#a1a19e')
  k.box(mid, 3.152, 0.168, span, 0.084, 0.193, '#f3f1e9')
  k.sign(1.016, 3.563, 0.234, 2.334, 0.486, 'Sainsbury’s', 'transparent', '#b04319', 0, {
    weight: 400,
    height: 0.82,
    border: false,
    pixelsPerMetre: 384,
  })
  k.box(mid, 2.825, 0.036, span, 0.636, 0.162, 'glass:#313538')
  k.box(mid, (0.43 + base) / 2, 0.024, span, 0.43 - base, 0.332, frame)
  k.box(mid, 0.427, 0.125, span, 0.057, 0.209, frame)
  k.box(mid, 2.542, 0.154, span, 0.095, 0.101, frame)
  k.box(w / 2 - 0.071, 1.59, 0.064, 0.142, 3.141, 0.322, frame)
  for (const x of [0.49, 1.54]) k.box(x, 1.791, 0.144, 0.055, 2.712, 0.065, frame)
  panel(k, mid, 1.49, 0.116, span, 2.127, 'plateGlass:#91a4ab')
  for (const [i, x] of [1.017, 2.059].entries()) {
    k.box(x, 1.383, 0.006, 0.96, 1.511, 0.03, '#eee9da')
    panel(k, x, 1.383, 0.024, 0.911, 1.463, i ? '#973737' : '#247994')
    panel(k, x, 1.798, 0.026, 0.911, 0.56, i ? '#3b8faa' : '#afd5de')
    for (let j = 0; j < 4; j++) {
      const u = x + (j - 1.5) * 0.212
      const y = i ? 1.658 - (j % 2) * 0.309 : 1.696
      const tint = ['#933636', '#b9b745', '#eee6d9', '#955370'][j]
      panel(k, u, y, 0.03, 0.172, 0.265, tint)
      panel(k, u, y + 0.148, 0.03, 0.115, 0.036, tint)
      panel(k, u, y - 0.063, 0.034, 0.072, 0.032, '#c98434')
      panel(k, u, y + 0.033, 0.034, 0.132, 0.079, cream)
    }
    if (!i) {
      k.sign(x, 1.36, 0.035, 0.414, 0.124, 'ONLY', 'transparent', cream, 0, { border: false })
      k.sign(x, 1.013, 0.035, 0.61, 0.508, '£1', 'transparent', cream, 0, { border: false })
    } else {
      for (const y of [0.873, 0.961, 1.049]) panel(k, x, y, 0.035, 0.622, 0.036, cream)
    }
  }
}

// Both building shells normally close the party wall. Keep the upper
// floors separate while joining the sales floor across the whole seam.
export function paintGrocerWall(k: Kit, id: string, a: Vec2, b: Vec2, base: number, top: number, wall: string) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (id === 'w166139209' && a[0] === grocerCorner[0] && b[0] === grocerRow[0][0]) {
    exit(k, w, base, top, wall)
    return true
  }
  const shared = Math.min(a[0], b[0]) === 153.95 && Math.max(a[0], b[0]) === grocerRow[0][0]
  const green = id === 'w166139209' && a[0] === greenStreetStart[0] && b[0] === 166.83
  const end = id === 'w166139209' && a[0] === 166.83 && b[0] === grocerCorner[0]
  if (!shared && !green && !end) return false
  const low = shared ? 3.18 : end ? 4 : 3.107
  k.box(0, (top + low) / 2, -0.105, w, top - low, 0.21, wall)
  if (green) {
    // The wall still backs 1–2 Green Street. The three glazed bays run
    // across a small change of bearing at the last mapped vertex.
    k.box((shopStart - w) / 2, (base + low) / 2, -0.105, shopStart, low - base, 0.21, wall)
    const dx = grocerCorner[0] - a[0],
      dz = grocerCorner[1] - a[1]
    const angle = Math.atan2(-dz, dx) - Math.atan2(a[1] - b[1], b[0] - a[0])
    k.at(-w / 2, 0, 0, angle, () => greenGrocer(k, Math.hypot(dx, dz) - grocerExit.setback))
  }
  return true
}
