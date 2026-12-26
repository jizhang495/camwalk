import type { Kit } from '../kit'

// The long runs in Main Court and Sherlock Court use the same mouldings as
// cathsWindows, with a single sheet of leaded glass behind each stone cross.
export const ketton = 'portland:#e3c396',
  arris = 'portland:#f4ddb3',
  ashlar = 'portland:#e3d2b6',
  plainTile = 'slate:#bd8365',
  fired = 'brick:#da9d84',
  iron = 'metal:#34302c'
const paint = 'plaster:#faf1de'

// The lead pattern is continuous in world space. Keep ordinary glass
// instanced because its blinds depend on the centre of each window.
function pane(k: Kit, x: number, y: number, z: number, w: number, h: number, colour: string) {
  const left = x - w / 2,
    right = x + w / 2
  const top = y + h / 2,
    bottom = y - h / 2
  k.tri([left, bottom, z], [right, bottom, z], [right, top, z], colour)
  k.tri([left, bottom, z], [right, top, z], [left, top, z], colour)
}

export function lights(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  n = 2,
  stone = ketton,
  transom = h > 1.85,
  glass = 'leaded:#697884'
) {
  k.box(x, y, 0.043, w + 0.202, h + 0.219, 0.129, stone)
  if (glass.startsWith('leaded:')) pane(k, x, y, 0.1285, w, h, glass)
  else k.box(x, y, 0.111, w, h, 0.035, glass)
  for (let i = 1; i < n; i++) k.box(x + w * (i / n - 0.5), y, 0.146, 0.096, h, 0.105, stone)
  if (transom) k.box(x, y + 0.181 * h, 0.143, w, 0.111, 0.095, stone)
  k.box(x, y - h / 2 - 0.062, 0.109, w + 0.283, 0.128, 0.239, stone === ketton ? arris : stone)
}

export function pediment(
  k: Kit,
  y: number,
  z: number,
  w: number,
  curved: boolean,
  stone: string,
  depth: number,
  rise = w * (curved ? 0.22 : 0.29)
) {
  const n = curved ? 6 : 2
  let a = -w / 2,
    b = y
  for (let i = 1; i <= n; i++) {
    const u = i / n - 0.5
    const x = u * w
    const top = y + (1 - 4 * u * u) * rise
    k.tri([a, b, z], [x, top, z], [0, y - 0.03, z], stone)
    k.box(
      (a + x) / 2,
      (b + top) / 2,
      z + 0.064 - depth / 2,
      Math.hypot(x - a, top - b) + 0.039,
      0.11,
      depth,
      stone,
      0,
      0,
      Math.atan2(top - b, x - a)
    )
    a = x
    b = top
  }
  k.box(0, y - 0.015, z - 0.047, w + 0.091, 0.112, 0.302, stone)
}

// The profile grid softens the edges of a steep roof. Restore the
// lower slope in front of the survey, clipping the ends at the hips.
export function apron(k: Kit, w: number, h: number, rise: number, leftHip = false, rightHip = false) {
  const run = rise * 0.781
  const colour = 'slate:#946e59'
  const left = leftHip ? run : 0,
    right = rightHip ? run : 0
  const a: [number, number, number] = [-w / 2, h + 0.029, 0]
  const b: [number, number, number] = [w / 2, h + 0.029, 0]
  const c: [number, number, number] = [-w / 2 + left, h + rise, -run]
  const d: [number, number, number] = [w / 2 - right, h + rise, -run]
  k.tri(a, b, c, colour)
  k.tri(b, d, c, colour)
  const leftSpan = Math.hypot(run, left),
    rightSpan = Math.hypot(run, right)
  k.tri(a, c, [c[0], h, -run], colour, [
    [0, a[1]],
    [-leftSpan, c[1]],
    [-leftSpan, h],
  ])
  k.tri(b, d, [d[0], h, -run], colour, [
    [0, b[1]],
    [rightSpan, d[1]],
    [rightSpan, h],
  ])
  k.box((left - right) / 2, h + rise / 2, -run - 0.044, w - left - right, rise, 0.108, colour)
}

export function attic(k: Kit, x: number, eaves: number, kind: 'gable' | 'round' | 'flat', n = 2) {
  k.at(x, eaves, -0.413, 0, () => {
    k.box(0, 0.897, -1.027, 1.8, 1.925, 2.107, 'plaster:#8b7d70')
    k.box(0, 1.153, 0.059, 1.805, 1.448, 0.127, paint)
    pane(k, 0, 1.153, 0.145, 1.544, 1.207, 'leaded:#708091')
    for (let i = 1; i < n; i++) k.box(1.544 * (i / n - 0.5), 1.15, 0.158, 0.084, 1.298, 0.058, paint)
    k.box(0, 0.487, 0.109, 1.92, 0.121, 0.233, paint)
    if (kind === 'flat') {
      k.box(0, 1.875, -0.911, 1.972, 0.161, 2.316, paint)
      k.box(0, 1.976, -0.918, 2.045, 0.061, 2.399, 'metal:#756e67')
    } else pediment(k, 1.867, 0.182, 1.979, kind === 'round', paint, 2.351)
  })
}

export function stack(k: Kit, x: number, top: number, z: number, pots = 3) {
  k.box(x, top - 2.116, z, 1.472, 4.266, 0.907, 'brick:#ca8e77')
  k.box(x, top - 0.248, z, 1.597, 0.137, 1.042, 'brick:#b47c62')
  k.box(x, top, z, 1.658, 0.177, 1.106, pots ? fired : ashlar)
  for (let i = 0; i < pots; i++)
    k.cyl(x + 0.444 * (i - (pots - 1) / 2), top + 0.299, z, 0.112, 0.139, 0.468, 'brick:#b7745f', 7)
}

export function cornice(k: Kit, w: number, h: number, stone = ketton, dentils = false) {
  k.box(0, h - 0.288, 0.06, w, 0.242, 0.204, stone)
  k.box(0, h - 0.084, 0.119, w, 0.158, 0.405, stone === ketton ? arris : stone)
  k.box(0, h + 0.021, 0.141, w, 0.085, 0.462, 'metal:#6e6456')
  if (dentils) {
    const n = Math.round(w / 0.49)
    for (let i = 0; i < n; i++) k.box(w * ((i + 0.5) / n - 0.5), h - 0.265, 0.182, 0.156, 0.21, 0.212, stone)
  }
}

// The raised ground floor, string courses and door heads run through the
// joint between the Old Lodge and Essex's slightly projecting east range.
export function mainCourses(k: Kit, w: number, h: number) {
  k.box(0, 0.481, 0.021, w, 1.045, 0.086, 'brick:#986c56')
  k.box(0, 1.042, 0.072, w, 0.155, 0.157, ketton)
  k.box(0, 5.015, 0.045, w, 0.212, 0.179, ketton)
  k.box(0, 5.142, 0.083, w, 0.054, 0.201, arris)
  cornice(k, w, h, ketton, true)
}

function collegeDoor(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    k.box(0, 2.591, 0.041, 2.397, 3.333, 0.209, ketton)
    k.box(0, 2.483, 0.149, 1.745, 3.069, 0.039, '#39261d')
    for (const s of [-1, 1]) {
      k.box(s * 0.409, 2.495, 0.18, 0.804, 2.954, 0.044, '#88432d')
      for (const y of [1.524, 2.554, 3.586])
        k.box(s * 0.41, y, 0.216, 0.603, y === 2.554 ? 1.163 : 0.618, 0.035, '#612f24')
      k.box(s * 0.958, 2.588, 0.146, 0.108, 3.062, 0.131, arris)
    }
    k.box(0.119, 2.123, 0.222, 0.068, 0.273, 0.048, 'metal:#d7b26a')
    k.box(0, 4.246, 0.134, 2.597, 0.182, 0.31, ketton)
    pediment(k, 4.425, 0.244, 2.648, true, arris, 0.358)
    // Short relief steps keep the walk along the court clear.
    for (let i = 0; i < 4; i++)
      k.box(0, 0.102 + i * 0.234, 0.075 - i * 0.02, 3.313 - i * 0.314, 0.243, 0.336 - i * 0.04, 'stone:#b5a080')
  })
}

export function courtBay(k: Kit, x: number, entrance = false, broad = false) {
  const width = broad ? 1.732 : 1.52
  if (entrance) collegeDoor(k, x)
  else {
    k.box(x, 0.482, 0.097, 1.331, 0.632, 0.095, 'leaded:#454141')
    k.box(x, 0.481, 0.164, 0.103, 0.629, 0.082, ketton)
    lights(k, x, 2.994, width, 2.526)
    k.box(x, 2.629, 0.146, width, 0.038, 0.041, '#cabfa2')
    for (const s of [-1, 1]) k.box(x + (s * width) / 4, 2.994, 0.141, 0.031, 2.526, 0.039, '#c5b698')
  }
  lights(k, x, 7.377, width, 2.849, 2, ketton, true, 'leaded:#586779')
  k.box(x, 6.926, 0.144, width, 0.033, 0.041, '#bba88d')
  k.box(x, 8.992, 0.088, width + 0.347, 0.205, 0.233, ketton)
  k.box(x, 9.121, 0.131, width + 0.486, 0.102, 0.328, arris)
  lights(k, x, 11.159, width, 1.835)
}

export function quoin(k: Kit, edge: number, h: number) {
  const n = Math.round(h / 0.413)
  const pitch = (h - 0.412) / n
  for (let i = 0; i < n; i++) {
    const w = i % 2 ? 0.629 : 0.421
    k.box(edge - (Math.sign(edge) * w) / 2, pitch * (i + 0.5), 0.052, w, pitch - 0.021, 0.172, ketton)
  }
}
