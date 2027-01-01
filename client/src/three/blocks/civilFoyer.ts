import type { Kit } from '../kit'
import { bead, cup } from '../regional/shopProps'
import { panel } from '../regional/westCambridgeLabs'

// Civil Engineering Building, 7a J J Thomson Avenue. AccessAble,
// 20 August 2024. The main stair and ground floor reception are
// visible through the revolving entrance. All doors stay closed.
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/civil-engineering-building
// https://www.building-estate-services.eng.cam.ac.uk/department-access-and-opening-hours
const dark = 'enamel:#28292d',
  frame = 'metal:#384148',
  zinc = 'metal:#9fa7a9',
  rail = 'metal:#b5b4ae',
  paper = 'matte:#e2e1d9',
  oak = '#cca06d',
  screen = 'glass:#435359',
  plate = 'plateGlass:#b1c6c2'
const pitch = 1.006,
  half = 5.55 * pitch

function pull(k: Kit, x: number) {
  for (const y of [0.517, 1.35]) k.rod(x, y, 0.072, x, y, 0.153, 0.012, rail, 7)
  k.rod(x, 0.517, 0.153, x, 1.35, 0.153, 0.012, rail, 7)
}

function dots(k: Kit, x: number, w: number, z: number) {
  const count = Math.ceil(w / 0.113)
  for (const y of [0.774, 1.305])
    for (let i = 0; i < count; i++)
      panel(k, x + ((i + 0.5 - count / 2) * w) / count, y, z, 0.067, 0.049, '#a6a7a0')
}
function sideDoor(k: Kit, s: number) {
  k.at(1.5 * pitch * s, 0, 0, 0, () => {
    // The automatic leaf has 93 cm clear between the jambs.
    for (const u of [-1, 1]) k.box(u * 0.443, 1.167, 0.031, 0.04, 2.241, 0.083, dark)
    for (const y of [0.059, 2.252]) k.box(0, y, 0.034, 0.907, 0.086, 0.086, dark)
    k.box(0, 0.006, 0.047, 0.953, 0.012, 0.214, rail)
    k.box(0, 2.256, 0.092, 0.615, 0.038, 0.064, rail)
    pull(k, -s * 0.31)
    dots(k, 0, 0.835, 0.022)
    if (s < 0) {
      k.box(-0.011, 1.542, 0.023, 0.165, 0.206, 0.019, paper)
      k.box(-0.011, 1.563, 0.035, 0.129, 0.127, 0.011, '#407654')
      k.box(-0.012, 1.166, 0.026, 0.137, 0.264, 0.019, paper)
      k.box(-0.012, 1.217, 0.038, 0.114, 0.139, 0.013, '#2b4193')
      k.sign(-0.012, 1.081, 0.04, 0.132, 0.051, 'Automatic', 'transparent', '#343a40', 0, {
        border: false,
        font: 'sans-serif',
      })
      k.cyl(-0.031, 1.58, 0.044, 0.013, 0.013, 0.004, paper, 7, Math.PI / 2)
      k.box(-0.027, 1.551, 0.045, 0.012, 0.038, 0.005, paper, 0, 0, 0.226)
      k.box(-0.012, 1.54, 0.045, 0.034, 0.01, 0.005, paper)
    }
  })
}

// Curved cheeks either side of the rotating leaves. Each opening
// faces the same floor mat. Keep the glass light enough for the
// waiting room and its opposite entrance to read through the drum.
function drum(k: Kit) {
  const r = 0.978
  k.cyl(0, 0.019, 0, r, r, 0.038, rail, 24)
  k.cyl(0, 0.044, 0, r - 0.048, r - 0.048, 0.017, 'grate:#8a8581', 24)
  k.cyl(0, 2.292, 0, r, r, 0.098, frame, 24)
  k.cyl(0, 1.149, 0, 0.036, 0.036, 2.298, dark, 9)
  for (const s of [-1, 1])
    for (let i = -3; i <= 3; i++) {
      const yaw = (s * Math.PI) / 2 + i * 0.244
      k.at(0.961 * Math.sin(yaw), 0, 0.961 * Math.cos(yaw), yaw, () => {
        panel(k, 0, 1.146, 0, 0.237, 2.207, plate)
        for (const y of [0.077, 2.231]) k.box(0, y, 0, 0.246, 0.069, 0.033, frame)
        if (Math.abs(i) === 3) k.box(i < 0 ? -0.116 : 0.116, 1.159, 0.012, 0.042, 2.206, 0.055, frame)
      })
    }
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, Math.PI / 4 + (i * Math.PI) / 2, () => {
      panel(k, 0.481, 1.151, 0, 0.9, 2.165, plate)
      k.box(0.919, 1.152, 0, 0.059, 2.159, 0.07, dark)
      for (const y of [0.09, 2.217]) k.box(0.478, y, 0, 0.917, 0.055, 0.078, dark)
      dots(k, 0.472, 0.834, 0.023)
      if (i === 0) {
        k.box(0.454, 1.143, 0.031, 0.253, 0.204, 0.012, paper)
        k.sign(0.454, 1.114, 0.041, 0.221, 0.046, 'Please sign in', 'transparent', '#314666', 0, {
          border: false,
        })
      }
    })
}
function curtain(k: Kit) {
  for (const s of [-1, 1]) {
    const width = half - pitch
    panel(k, (s * (half + pitch)) / 2, 1.172, 0, width, 2.338, plate)
    sideDoor(k, s)
    for (let i = 3; i < 6; i++) {
      const x = s * i * pitch
      k.box(x, 1.169, 0.012, 0.066, 2.341, 0.105, frame)
      dots(k, x - s * 0.499, 0.931, 0.023)
    }
    for (const x of [pitch, pitch * 2, half]) k.box(s * x, 1.176, 0.014, 0.076, 2.358, 0.115, frame)
    k.box((s * (half + 2 * pitch)) / 2, 0.062, 0.01, half - 2 * pitch, 0.106, 0.09, frame)
    for (const x of [3.06, 4.98]) {
      k.box(x * s, 2.397, -0.164, 0.149, 4.549, 0.297, oak)
      k.box(x * s, 0.112, -0.168, 0.183, 0.206, 0.353, frame)
      k.cyl(x * s, 0.294, -0.007, 0.046, 0.046, 0.019, zinc, 8, Math.PI / 2)
    }
  }
  panel(k, 0, 3.486, 0, half * 2, 2.277, plate)
  for (let i = -5; i <= 5; i++) k.box(i * pitch, 3.486, 0.013, 0.063, 2.314, 0.122, frame)
  for (const y of [2.346, 3.778, 4.54]) k.box(0, y, 0, half * 2, 0.064, 0.161, frame)
  for (const x of [-2.091, 2.034])
    for (const s of [-1, 1]) k.rod(x, 3.778, 0.058, x + s * 1.177, 3.672, 1.982, 0.035, zinc, 6)
  k.box(2.074, 1.342, 0.081, 0.157, 0.244, 0.113, '#d9b949')
  for (let i = 0; i < 5; i++) k.box(2.074, 1.36 + i * 0.013, 0.142, 0.081, 0.007, 0.006, frame)
  k.cyl(2.074, 1.29, 0.139, 0.024, 0.024, 0.019, dark, 8, Math.PI / 2)
  drum(k)
}

// The north end of the foyer, below the steel stair and landing.
function seats(k: Kit) {
  const slate = '#484854'
  k.at(-4.728, 0, -1.808, Math.PI / 2, () => {
    for (const s of [-1, 1]) {
      for (const z of [-0.344, 0.348]) k.rod(s * 1.047, 0.012, z, s * 1.018, 0.251, z, 0.024, oak, 6)
      k.box(s * 1.083, 0.486, 0, 0.109, 0.501, 0.838, slate)
      k.box(s * 0.509, 0.302, 0.029, 1.013, 0.25, 0.789, '#575764')
      k.box(s * 0.51, 0.591, -0.322, 1.014, 0.442, 0.176, slate, -0.153)
    }
  })
  for (const s of [-1, 1]) {
    k.at(-3.129, 0, -1.814 + s * 0.493, -Math.PI / 2 + s * 0.279, () => {
      for (const a of [-1, 1])
        for (const b of [-1, 1]) k.rod(0.224 * a, 0.412, 0.212 * b, 0.298 * a, 0.012, 0.28 * b, 0.021, oak, 6)
      cup(k, 0, 0.431, 0, 0.36, 0.271, 0.119, '#343347', 10)
      k.box(0, 0.569, -0.252, 0.467, 0.337, 0.126, slate, -0.159)
      for (const a of [-1, 1]) k.box(a * 0.291, 0.498, -0.022, 0.084, 0.201, 0.443, slate, 0.156)
    })
  }
  k.box(-3.96, 0.405, -1.769, 0.572, 0.032, 1.062, oak)
  for (const x of [-4.18, -3.75])
    for (const z of [-1.323, -2.193]) k.rod(x, 0.378, z, x, 0.019, z, 0.019, oak, 6)
  for (const z of [-1.761, -2.021])
    k.box(-3.954, 0.431, z, 0.233, 0.019, 0.181, z === -1.761 ? '#cf9e73' : paper, 0, 0.183)
  cup(k, -4.45, 0.209, -3.863, 0.704, 0.688, 0.319, '#b9b168', 18)
  pot(k, -4.814, -3.764, 0.774)
  // The wheeled monitor stands beside the entrance to the labs.
  k.box(-5.009, 0.123, -5.297, 0.372, 0.059, 0.822, rail)
  for (const s of [-1, 1]) {
    k.cyl(-5.009, 0.617, -5.297 + s * 0.134, 0.023, 0.023, 1.006, rail, 6)
    k.cyl(-5.009, 0.061, -5.297 + s * 0.361, 0.046, 0.046, 0.107, dark, 6)
  }
  k.box(-5.015, 1.369, -5.297, 0.079, 0.752, 1.291, dark)
  k.box(-4.968, 1.369, -5.297, 0.022, 0.689, 1.219, '#61748c')
}

function pot(k: Kit, x: number, z: number, h: number) {
  cup(k, x, 0.164, z, 0.185, 0.119, 0.33, '#956d51')
  for (let i = 0; i < 6; i++) {
    const a = i * 2.419,
      u = x + Math.cos(a) * 0.164,
      v = z + Math.sin(a) * 0.156,
      y = h - 0.163 - i * 0.043
    k.rod(x, 0.161, z, u, y, v, 0.012, '#596447', 5)
    bead(k, u, y, v, 0.072, 0.152, 0.087, i % 2 ? '#628049' : '#52683a')
  }
}

// White mail slots, monitors and a lower side surface next to
// reception. The high counter is 118 cm above the tiled floor.
function reception(k: Kit) {
  k.box(0, 0.459, -0.419, 1.902, 0.839, 0.806, dark)
  for (let i = 0; i < 55; i++) k.box(-0.919 + i * 0.034, 0.463, -0.012, 0.021, 0.828, 0.026, oak)
  k.box(0, 0.898, -0.401, 1.898, 0.053, 0.814, paper)
  k.box(-0.244, 1.041, -0.118, 1.411, 0.278, 0.237, '#3c383d')
  k.box(1.451, 0.749, -0.459, 1.01, 0.042, 0.887, paper)
  for (const z of [-0.811, -0.07]) k.box(1.923, 0.371, z, 0.029, 0.742, 0.039, frame)
  for (let i = 0; i < 3; i++) {
    const x = 1.107 + i * 0.278
    for (let j = 0; j < 2; j++) {
      k.box(x, 0.132 + j * 0.249, -0.241, 0.265, 0.241, 0.354, (i + j) % 2 ? '#977759' : '#bd9771')
      k.box(x - 0.012, 0.167 + j * 0.249, -0.059, 0.137, 0.068, 0.011, paper)
    }
  }
  k.box(1.215, 0.901, -0.255, 0.25, 0.261, 0.292, '#927255')
  k.box(0.598, 0.969, -0.187, 0.157, 0.093, 0.188, dark, 0.198)
  for (const x of [-0.451, 0.103]) {
    k.box(x, 1.186, -0.349, 0.049, 0.528, 0.06, zinc)
    k.box(x, 1.352, -0.417, 0.532, 0.285, 0.069, dark)
  }
  k.box(0.251, 1.267, -0.118, 0.279, 0.172, 0.121, paper)
  k.box(0.251, 1.267, -0.053, 0.204, 0.112, 0.013, '#505359')
  k.box(-1.202, 0.349, -1.153, 1.239, 0.69, 0.537, paper)
  for (let i = 0; i < 12; i++) k.box(-1.219, 0.696 + i * 0.112, -1.15, 1.269, 0.013, 0.52, paper)
  for (const x of [-1.814, -1.52, -1.21, -0.883, -0.593]) k.box(x, 1.33, -1.145, 0.012, 1.313, 0.525, paper)
}

function flight(k: Kit) {
  const level = 3.139,
    start = -4.182,
    run = 4.139
  k.box(-3.017, level - 0.127, -2.756, 1.633, 0.254, 2.891, frame)
  for (let i = 0; i < 18; i++) {
    const y = level * (1 - (i + 1) / 19),
      z = start - (run * (i + 0.5)) / 18
    k.box(-3.016, y - 0.024, z, 1.612, 0.048, run / 18 - 0.007, '#a99c84')
  }
  const distance = Math.hypot(level, run)
  for (const x of [-3.839, -2.197]) {
    k.box(x, level / 2 - 0.142, start - run / 2, 0.084, 0.364, distance, frame, -Math.atan2(level, run))
    for (let i = 0; i <= 6; i++)
      k.box(x, level * (1 - i / 6) + 0.427, start - (run * i) / 6, 0.047, 1.169, 0.063, dark)
    for (const h of [0.43, 0.738, 1.014]) k.rod(x, level + h, start, x, h, start - run, 0.022, frame, 6)
    k.box(x, level + 1.014, -2.792, 0.051, 0.057, 2.786, dark)
    for (const z of [-1.446, -2.831]) k.box(x, level + 0.498, z, 0.046, 1.084, 0.053, frame)
  }
}

function gallery(k: Kit) {
  const rear = -10.624
  k.box(0, -0.155, rear / 2, 11.624, 0.31, -rear + 0.042, '#b5ada3')
  for (let i = 1; i < 9; i++) k.box(0, 0.001, -1.21 * i, 11.612, 0.002, 0.01, '#928d86')
  for (let i = 0; i < 34; i++) k.box((i - 16.5) * 0.122, 0.019, -1.329, 0.107, 0.035, 2.562, 'grate:#888481')
  k.box(0, 4.699, rear / 2, 11.623, 0.222, -rear, '#d0c3ab')
  for (const z of [-1.315, -4.382, -7.458, -10.533]) {
    k.box(0, 4.481, z, 11.649, 0.238, 0.284, frame)
    for (const x of [-1.439, 2.331, 3.788]) k.box(x, 4.349, z, 1.198, 0.043, 0.108, 'light:#ffeed6')
  }
  for (const s of [-1, 1]) {
    k.at(s * 5.736, 0, rear / 2, (-s * Math.PI) / 2, () => {
      k.box(0, 2.298, -0.086, -rear, 4.659, 0.152, frame)
      for (let i = 0; i < 9; i++) {
        const x = 1.181 * (i - 4)
        const glazed = s < 0 ? [0, 1, 3, 5].includes(i) : [5, 8].includes(i)
        panel(k, x, 1.236, 0.003, 1.154, 2.428, glazed ? 'glass:#778684' : '#464950')
        panel(k, x, 3.539, 0.003, 1.154, 2.114, '#4a4e53')
        if (glazed) k.box(x + 0.528, 1.269, 0.039, 0.073, 2.451, 0.064, dark)
      }
      k.box(0, 2.466, 0.051, -rear, 0.049, 0.144, dark)
    })
  }
  k.box(0, 2.301, rear, 11.614, 4.613, 0.237, frame)
  for (let i = -5; i <= 5; i++) {
    panel(k, i * 1.018, 1.452, rear + 0.127, 0.949, 2.786, i < 0 ? '#485254' : 'glass:#9ab6c4')
    panel(k, i * 1.018, 3.707, rear + 0.127, 0.949, 1.599, 'glass:#829da8')
  }
  seats(k)
  flight(k)
  k.at(4.14, 0, -2.52, -Math.PI / 2, () => reception(k))
  k.at(0.882, 0, -5.041, 0, () => pot(k, 0, 0, 0.934))
  k.cyl(-0.345, 0.622, -4.929, 0.017, 0.017, 1.244, rail, 8)
  k.cyl(-0.345, 0.023, -4.929, 0.154, 0.154, 0.036, rail, 12)
  k.box(-0.345, 1.218, -4.929, 0.294, 0.236, 0.021, paper, -0.36, -0.921)
  k.at(-4.15, 0, -0.351, Math.PI, () => {
    k.box(0, 0.633, 0, 0.038, 1.266, 0.043, dark)
    k.box(0, 1.235, 0.013, 0.342, 0.466, 0.093, '#437453')
    k.box(0, 1.148, 0.074, 0.244, 0.181, 0.095, frame)
  })
}

// Close the aperture to the return walls. The opaque cassettes and
// square posts continue to the south end of the laboratory.
function frontage(k: Kit, w: number) {
  for (const s of [-1, 1]) {
    const stop = w / 8
    k.box((s * (stop + half)) / 2, 2.261, -0.145, stop - half + 0.035, 5.016, 0.299, frame)
    k.box(s * half, 2.305, 0.091, 0.142, 4.751, 0.193, zinc)
  }
  k.box(0, -0.141, -0.099, w / 4 + 0.01, 0.284, 0.199, frame)
  k.box(0, 4.641, 0.079, w / 4, 0.133, 0.319, frame)
  curtain(k)
  gallery(k)
}
export function civilWest(k: Kit, w: number, h: number) {
  const bay = w / 40
  // The entrance is 7/16 along the mapped west wall, at the end
  // of the path. Fit the threshold to the approach.
  k.at(-w / 16, 0.137, 0, 0, () => frontage(k, w))
  // Deep flanking shades stop either side of the tall entrance.
  // Return the horizontal louvres onto a dark tray over the benches.
  for (const [left, right] of [
    [-w / 2, (-3 * w) / 16],
    [w / 16, w / 2],
  ]) {
    const span = right - left,
      mid = (left + right) / 2,
      count = Math.round(span / bay)
    k.box(mid, 3.279, 0.981, span, 1.281, 1.982, frame)
    k.box(mid, 2.833, 1.981, span, 0.389, 0.074, 'metal:#71818a')
    for (let i = 0; i < 12; i++) k.box(mid, 3.078 + i * 0.068, 1.992, span, 0.029, 0.079, 'metal:#5a646c')
    for (let i = 0; i < count; i++) {
      const x = left + ((i + 0.5) * span) / count,
        u = x - span / count / 2
      panel(k, x, 1.342, 0.043, span / count - 0.039, 2.645, i % 3 ? 'glass:#243339' : screen)
      k.box(u, 1.336, 0.079, 0.061, 2.642, 0.138, dark)
      if (i % 2 === 0) k.box(u, 3.285, 1.997, 0.048, 1.239, 0.063, zinc)
    }
    k.box(mid, 0.167, 0.035, span, 0.121, 0.124, frame)
  }
  // A pale, trussed rail holds the projecting leading edges of the
  // fins in line over the approach. Slim glass blades return at an angle.
  for (const [base, top, row] of [
    [3.929, 8.046, 0],
    [8.046, h - 0.51, 1],
  ]) {
    const high = top - base,
      y = base + high / 2
    k.box(0, base - 0.089, 2.033, w, 0.175, 0.217, 'metal:#ced4d5')
    k.box(0, base - 0.179, 2.045, w, 0.035, 0.212, frame)
    for (let i = 0; i < 48; i++) {
      const step = w / 48,
        u = (i - 24) * step,
        x = u + step / 2
      const opaque = (i + row * 4) % 10 === 2
      const low = row === 0 ? 4.756 : base
      panel(
        k,
        x,
        (low + top) / 2,
        0.04,
        step - 0.052,
        top - low,
        opaque ? 'metal:#7e8b92' : i % 3 ? 'glass:#5c7783' : 'glass:#506976'
      )
      if (!opaque) {
        k.box(x, top - 0.743, 0.094, step, 0.048, 0.109, frame)
        panel(k, x, top - 0.375, 0.056, step - 0.062, 0.677, 'glass:#37474b')
      }
      k.box(u, (low + top) / 2, 0.127, 0.066, top - low + 0.046, 0.242, dark)
      if (i > 0) {
        k.at(u - 0.238, y, 1.804, -0.756, () => panel(k, 0, 0, 0, 0.653, high - 0.147, plate))
        k.box(u, y, 2.017, 0.071, high - 0.124, 0.098, 'metal:#bcc8cc')
        k.box(u - 0.476, y, 1.578, 0.017, high - 0.156, 0.029, frame)
        for (const s of [-1, 1]) k.box(u, y + s * (high / 2 - 0.23), 1.984, 0.109, 0.069, 0.164, rail)
      }
    }
  }
  k.box(0, h - 0.312, 1.008, w, 0.536, 2.022, frame)
  k.box(0, h - 0.036, 1.047, w + 0.088, 0.081, 2.175, zinc)
}
