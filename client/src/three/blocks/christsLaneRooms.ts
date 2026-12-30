import type { Kit } from '../kit'
import { counter } from './displayJoinery'

const gold = 'metal:#b18f5b'
const steel = 'metal:#b4b2af'
const charcoal = '#37312d'
const china = '#f9efe0'

// In the stepped St Andrew's Street range the rear party lines converge.
// Taper the display rooms, particularly at Zara's oblique south return.
export function streetRoom(k: Kit, w: number, h: number, unit: 'H&M' | 'Zara') {
  const zara = unit === 'Zara'
  const depth = 6.55
  const left = -w / 2 + 0.045,
    right = -left
  const a = left + 0.36,
    b = right - (zara ? 1.96 : 0.36)
  const wall = zara ? 'plaster:#d4b794' : 'plaster:#f0dbbc'
  const floor = zara ? 'honedStone:#ac8d71' : 'honedStone:#cfb59a'
  // The ground rises under the far side of the display. Bring the
  // sales floor up to the sill and keep a small inset at the entrance.
  const lift = 0.184
  for (const [x, u] of [
    [left, a],
    [right, b],
  ]) {
    const angle = Math.atan2(x - u, depth)
    k.box((x + u) / 2, h / 2, -depth / 2, 0.072, h, Math.hypot(depth, u - x), wall, 0, angle)
    k.at((x + u) / 2, lift, -depth / 2, angle - (Math.sign(x) * Math.PI) / 2, () =>
      accessories(k, zara, x < 0 ? 1 : -1)
    )
  }
  k.box((a + b) / 2, h / 2, -depth, b - a, h, 0.116, wall)
  k.tri([left, lift, 0], [right, lift, 0], [a, lift, -depth], floor)
  k.tri([a, lift, -depth], [right, lift, 0], [b, lift, -depth], floor)
  k.box(0, lift / 2, -0.042, w - 0.09, lift, 0.084, floor)
  k.tri([left, h, 0], [a, h, -depth], [right, h, 0], china)
  k.tri([a, h, -depth], [b, h, -depth], [right, h, 0], china)
  for (let i = 1; i <= 4; i++) {
    const x = a + (i * (b - a)) / 5
    k.box(x, h - 0.033, -3.12, 0.122, 0.062, 5.35, charcoal)
    for (const z of [-1.72, -3.36, -4.96]) k.box(x, h - 0.078, z, 0.113, 0.041, 1.18, '!#fff0c8')
  }
  k.at(0, lift, 0, 0, () => fashionFloor(k, zara))
}

function handbag(k: Kit, x: number, y: number, z: number, leather: string) {
  k.box(x, y + 0.126, z, 0.369, 0.252, 0.153, leather)
  k.box(x, y + 0.188, z + 0.081, 0.351, 0.092, 0.022, leather)
  k.box(x, y + 0.146, z + 0.096, 0.054, 0.034, 0.014, gold)
  for (const s of [-1, 1]) k.box(x + s * 0.088, y + 0.295, z, 0.022, 0.111, 0.027, leather, 0, 0, s * 0.268)
  k.box(x, y + 0.35, z, 0.165, 0.022, 0.027, leather)
}

// Shallow illuminated cabinets turn along the party walls, with straps,
// bags and folded knitwear visible obliquely between the street columns.
function accessories(k: Kit, zara: boolean, side: number) {
  const finish = zara ? '#694838' : '#bd8150'
  const tones = zara ? ['#c99e74', charcoal, '#943b32'] : ['#29394d', '#df6344', '#f3d293']
  k.box(0, 1.195, 0.074, 5.75, 2.39, 0.067, finish)
  for (const i of [-1, 0, 1]) {
    const x = side * i * 1.857
    k.box(x, 1.293, 0.122, 1.769, 1.992, 0.025, zara ? '#bc9875' : '#ecceaf')
    for (const y of [0.347, 0.956, 1.572, 2.184]) {
      k.box(x, y, 0.304, 1.77, 0.052, 0.373, finish)
      if (y > 0.4) k.box(x, y - 0.032, 0.431, 1.675, 0.015, 0.023, '!#ffe2b8')
    }
    for (const j of [-1, 0, 1]) {
      const u = x + j * 0.53
      handbag(k, u, 1.6, 0.303, tones[(i + j + 3) % 3])
      for (const y of [0.377, 0.984])
        k.box(u, y + 0.142, 0.296, 0.433, 0.284, 0.304, tones[(j + (y > 0.4 ? 1 : 2)) % 3])
    }
  }
}

function fashionFloor(k: Kit, zara: boolean) {
  const rail = zara ? '#4c4138' : steel
  const oak = zara ? '#8b6646' : '#d2a566'
  const colours = zara
    ? ['#383333', '#b29672', '#eee4d1', '#745e50']
    : ['#c65844', '#7185a0', '#efe4cc', '#5c4350']
  k.at(1.01, 0, -5.746, 0, () => counter(k, 2.524, oak, china))
  // Narrow timber slats flank the brand panel. A second, lower rail
  // faces the window, leaving the central sightline to the counter.
  for (const s of [-1, 1]) {
    for (let i = 0; i < 13; i++) k.box(s * (1.484 + i * 0.274), 1.217, -6.436, 0.19, 2.434, 0.095, oak)
    const u = s * (zara ? 2.349 : 4.926)
    k.at(u, 0, zara ? -2.032 : -1.368, s * -0.202, () => {
      for (const j of [-1, 1]) {
        k.box(j * 0.668, 0.796, 0, 0.032, 1.592, 0.032, rail)
        k.box(j * 0.668, 0.031, 0, 0.082, 0.062, 0.584, rail)
      }
      k.box(0, 1.592, 0, 1.399, 0.034, 0.037, rail)
      for (let i = 0; i < 8; i++) {
        const at = (i - 3.5) * 0.137
        const cloth = colours[(Math.floor(i / 2) + s + 1) % 4]
        const drop = (zara ? 0.992 : 0.789) + (i % 3) * 0.061
        k.box(at, 1.511, 0, 0.021, 0.144, 0.021, rail)
        k.box(at, 1.442 - drop / 2, 0, 0.112, drop, 0.392, cloth)
        k.box(at, 1.177, 0.21, 0.109, 0.503, 0.119, cloth, -0.126)
        if (i % 3 === 1) k.box(at, 1.226, 0.284, 0.059, 0.089, 0.011, china)
      }
    })
    // Keep the small stepped display clear of the outer dress forms.
    const x = s * (zara ? 6.063 : 5.643)
    if (s < 0) {
      // A suspended collection card above the bag stand, clear of the glass.
      for (const j of [-1, 1]) k.box(x + j * 0.337, 2.265, -0.803, 0.011, 0.836, 0.011, rail)
      k.box(x, 1.567, -0.803, 1.019, 0.836, 0.033, zara ? '#6c4232' : '#bb3b30')
      k.sign(x, 1.638, -0.778, 0.923, 0.256, zara ? 'STUDIO' : 'DENIM', 'transparent', china, 0, {
        font: zara ? 'Georgia' : 'Arial',
        weight: zara ? 400 : 800,
      })
      k.box(x, 1.44, -0.78, 0.613, 0.012, 0.008, china)
    }
    k.box(x, 0.287, -0.444, 0.758, 0.574, 0.553, oak)
    k.box(x, 0.594, -0.444, 0.804, 0.041, 0.591, china)
    handbag(k, x, 0.615, -0.444, zara ? '#734033' : '#962d43')
  }
  k.sign(
    0,
    1.828,
    -6.474,
    zara ? 2.13 : 1.53,
    0.572,
    zara ? 'ZARA' : 'H&M',
    'transparent',
    zara ? charcoal : '#bd2437',
    0,
    {
      font: zara ? 'Georgia' : 'Arial',
      weight: zara ? 400 : 800,
    }
  )
  for (const s of [-1, 1]) {
    // Display tables sit clear of the mannequin risers in the windows.
    k.at(s * (zara ? 4.44 : 2.84), 0, zara ? -2.382 : -1.924, s * 0.169, () => {
      for (const j of [-1, 1]) k.box(j * 0.844, 0.44, 0, 0.066, 0.88, 0.729, rail)
      k.box(0, 0.884, 0, 1.969, 0.081, 0.838, oak)
      for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 0.451
        for (let row = 0; row < 3 + ((i + 1) % 3); row++)
          k.box(x, 0.968 + row * 0.084, row % 2 ? 0.086 : 0.048, 0.39, 0.078, 0.442, colours[(i + s + 1) % 4])
        k.box(x, 0.884, 0.427, 0.156, 0.057, 0.019, china)
      }
    })
    k.at(s * (zara ? 3.56 : 4.274), 0, zara ? -4.928 : -4.113, s * (zara ? -0.13 : -0.418), () => {
      k.box(0, 0.075, 0, 3.097, 0.15, 0.579, oak)
      for (const u of [-1.47, 1.47]) k.box(u, 1.031, 0, 0.045, 1.951, 0.045, rail)
      k.box(0, 1.997, 0, 2.962, 0.047, 0.048, rail)
      for (let i = 0; i < 6; i++) {
        const drop = (zara ? 1.089 : 0.782) + (i % 3) * 0.087
        const colour = colours[(Math.floor(i / 2) + s + 1) % 4]
        k.at((i - 2.5) * 0.482, 1.902, 0, s * 0.656, () => {
          k.box(0, 0.054, 0, 0.024, 0.109, 0.024, rail)
          k.box(0, -drop / 2, 0, 0.346, drop, 0.14, colour)
          for (const d of [-1, 1]) k.box(d * 0.191, -0.29, 0, 0.113, 0.563, 0.141, colour, 0, 0, d * 0.099)
          k.box(0, -0.019, 0.054, 0.114, 0.044, 0.038, rail)
        })
      }
    })
  }
}
