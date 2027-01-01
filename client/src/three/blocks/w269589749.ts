import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { band, graphite, louvres } from '../regional/babbageParts'
import { coat, flat, panel as gradedPanel } from '../regional/homeFinish'
import { flatRoof } from '../regional/lasdunRange'
import { threshold, walls } from '../regional/placeParts'
import { panel, sheet } from '../regional/westCambridgeLabs'
import { labServiceDoor } from '../regional/westLabEntries'
import { length } from '../roadPlan'
import { onEdge } from './caiusCourts'
import { msmReception } from './msmReception'
import type { BuildingDetail } from './types'

// The 2013 department account shows grain boundaries picked out in relief.
// Step the diagonal joints by courses, with a projecting header beside a
// dark recess. The actual pattern and the number of grains are estimates.
// https://www.msm.cam.ac.uk/wp-content/uploads/sites/11/2026/11/Material_Eyes_Issue25_Autumn2013.pdf#page=2
// https://marksmulian.co.uk/pdf11/bpcambridge.pdf#page=7
// https://www.msm.cam.ac.uk/about-us/department/
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/department-of-materials-science-and-metallurgy
function grains(k: Kit, w: number) {
  const pitch = (w - 0.6) / 5
  for (let j = 0; j < 5; j++) {
    for (let row = 0; row < 43; row++) {
      const v = row / 42
      const x = (j - 2) * pitch + Math.round((Math.abs(v - 0.48) - 0.24) * pitch * 2) * 0.224 * (j % 2 ? 1 : -1)
      const y = 0.6 + row * 0.3
      panel(k, x, y, 0.022, 0.45, 0.294, 'stock:#a99785')
      panel(k, x + 0.338, y, 0.048, 0.22, 0.291, 'stock:#fff9e9')
    }
  }
}

const eaves = 16
const labEnd = 71.3
const parapet = 18.28
const wall = 'stock:#fff5ed:#c3b194:0.82'
const west = 86.75,
  terrace = 7.51

// N Chadwick, 26 October 2018. Look south-west across the car park.
// https://commons.wikimedia.org/wiki/File:West_Cambridge_Site_-_Department_of_Materials_Science_-_geograph.org.uk_-_6438069.jpg
// Dark spandrels separate the floors. The first few full bays
// are behind the tree or off frame. The tall western slit has a third light.
function labWindow(k: Kit, x: number, sill: number, head: number, bay: number) {
  const w = 1.38,
    mid = (sill + head) / 2
  panel(k, x, mid, 0.125, w, head - sill, graphite)
  for (const sign of [-1, 1]) {
    const u = x + (sign * w) / 2
    sheet(k, [u, sill, 0.125], [u, sill, 0.24], [u, head, 0.24], [u, head, 0.125], graphite)
  }
  k.box(x, head - 0.045, 0.177, w, 0.09, 0.13, graphite)
  k.box(x, sill + 0.036, 0.196, w, 0.072, 0.17, 'metal:#909495')
  // Across open ground, both tiers catch the sky. Carry the reflection
  // down to a darker foot and keep the blue-grey spandrel distinct.
  const pane = (low: number, high: number, tint: string, base = 1, top = base) =>
    gradedPanel(k, x - 0.63, x + 0.63, low, high, 0.144, flat(tint), 0, base, top)
  const sky = ['glass:#a5dbff', 'glass:#a1d7f6', 'glass:#b1daf5'][bay % 3]
  pane(sill + 0.09, 5.04, 'glass:#384650')
  pane(5.1, 5.71, 'glass:#c0f1fc', 0.27, 1.36)
  pane(5.71, 7.78, 'glass:#c0f1fc', 1.36, 1.65)
  pane(7.85, 9.3, 'glass:#84acc6', 0.81, 0.95)
  pane(9.37, 11.87, sky, 1.62, 1.02)
  for (const y of [5.07, 7.815, 9.335]) k.box(x, y, 0.161, w - 0.04, 0.066, 0.05, graphite)
  if (head > 12) {
    pane(11.94, 13.55, 'glass:#84acc6', 0.81, 0.95)
    pane(13.62, head - 0.1, 'glass:#b5d2da', 1.14, 0.86)
  }
}

// Local x runs west from the north-east corner. The ground at the car park
// is about 2.4 m above the foundation median at mid-run. Keep the lower roof
// at the surveyed eaves, with a level parapet above the north labs.
function northLabs(k: Kit) {
  const buff = coat('gault:#c9aa86:#b7a38d:0.84')
  const sill = 3.86
  k.box(labEnd / 2, (parapet + eaves) / 2, -0.115, labEnd, parapet - eaves, 0.25, wall)
  k.box(labEnd / 2, parapet, 0.02, labEnd + 0.04, 0.12, 0.51, graphite)
  let start = 0
  for (let bay = 0; bay < 19; bay++) {
    const tall = bay === 18
    const x = tall ? 66.4 : 2.45 + bay * 3.3
    const head = tall ? 16.44 : 12
    gradedPanel(k, start, x - 0.69, sill, parapet, 0.24, buff)
    gradedPanel(k, x - 0.69, x + 0.69, head, parapet, 0.24, buff)
    labWindow(k, x, sill, head, bay)
    start = x + 0.69
  }
  gradedPanel(k, start, labEnd, sill, parapet, 0.24, buff)
  for (const sign of [-1, 1]) {
    k.at(sign === -1 ? 0 : labEnd, 0, 0, (sign * Math.PI) / 2, () => {
      gradedPanel(k, Math.min(0, -sign * 0.24), Math.max(0, -sign * 0.24), sill, parapet, 0, buff)
    })
  }
  k.box(labEnd / 2, 1.83, 0.093, labEnd, 4.06, 0.26, 'castConcrete:#cac7bf')
  k.box(labEnd / 2, 3.82, 0.145, labEnd, 0.085, 0.26, 'honedStone:#c9c6be')
}

function plant(k: Kit, w: number) {
  // Keep the solar array behind the charcoal screen. Only the two groups
  // of exhausts and their support rails break the roofline in the photo.
  k.box(w / 2, 18.06, -14.6, 77.8, 4.16, 15.82, 'metal:#646665')
  for (let j = -9; j <= 9; j++) k.box(w / 2 + j * 4.03, 20.195, -14.6, 3.9, 0.11, 11.73, 'glass:#44505e')
  // A short run of pale folds is visible past the end of the brick parapet.
  k.box(w / 2 + 35.42, 19.44, -6.63, 7, 2.02, 0.23, 'ribbedMetal:#bebfb5')
  k.box(34.8, 17.84, -1.13, 59.2, 3.76, 0.3, 'ribbedMetal:#323740')
  // The western end sits further back. In both 2018 photographs
  // the projection of this return meets the existing charcoal screen.
  k.box(65.35, 20.72, -9.04, 10.7, 1.36, 4.32, 'ribbedMetal:#323740')
  for (const x of [14.9, 42.45]) {
    for (const u of [-1.5, -0.5, 0.5, 1.5]) {
      k.cyl(x + u, 18.56, -1.72, 0.166, 0.166, 5.2, 'metal:#9da6aa', 8)
      k.cyl(x + u, 21.28, -1.72, 0.102, 0.166, 0.24, 'metal:#bac2c6', 8)
    }
    for (const u of [-2.16, -0.99, 0, 0.99, 2.16]) k.box(x + u, 20.34, -1.27, 0.053, 1.86, 0.073, graphite)
    for (const y of [20.15, 20.94]) k.box(x, y, -1.323, 4.4, 0.054, 0.07, graphite)
  }
}

// The same slit window and brick stop appear at the left of 6438071
// and the right of 6438069. Retain the fitted laboratories up to that
// join. Three bands of pale vertical blades then turn the corner.
function fins(k: Kit, y: number) {
  const end = west - 0.76,
    span = end - labEnd,
    metal = 'metal:#e4dabc'
  k.box(labEnd + span / 2, y, 0.409, span, 1.332, 0.812, 'ribbedMetal:#514c42')
  k.box(end + 0.394, y, -1.363, 0.79, 1.33, 2.971, graphite)
  k.cyl(end, y, 0.053, 0.754, 0.754, 1.33, graphite, 20)
  const blade = (x: number, z: number, a: number) => k.box(x, y, z, 0.121, 1.518, 0.253, metal, 0, a)
  for (let j = 0; j < 72; j++) blade(labEnd + span * ((j + 0.5) / 72), 0.917, 0)
  for (let j = 0; j < 7; j++) {
    const a = ((j + 0.5) * Math.PI) / 14
    blade(end + 0.87 * Math.sin(a), 0.047 + 0.87 * Math.cos(a), a)
  }
  for (let j = 0; j < 14; j++) blade(end + 0.87, -0.066 - 0.205 * j, Math.PI / 2)
}

function entrance(k: Kit, w: number, base: number, floor: number) {
  // Keep the old survey datum at W107-A and the whole recess behind
  // the street wall. The short screen ends at the low brick return.
  const entry = w / 2 + 30.46,
    jamb = entry + 0.071,
    highJamb = entry + 1.88,
    span = west - labEnd,
    end = floor + 5.748
  k.box((labEnd + jamb) / 2, (base + floor) / 2, -0.138, jamb - labEnd, floor - base, 0.283, wall)
  k.at(entry, floor, 0, 0, () => msmReception(k))
  k.box((jamb + w) / 2, (base + terrace) / 2, -0.073, w - jamb + 0.012, terrace - base, 0.151, wall)
  k.box((jamb + w) / 2, terrace, 0.011, w - jamb + 0.04, 0.064, 0.194, graphite)
  band(k, west - 1.44, floor + 1.531, 1.195, 1.908, 1)
  panel(k, (highJamb + west) / 2, (end + terrace) / 2, 0.036, west - highJamb, end - terrace, 'glass:#70909b')
  for (let j = 0; j < 7; j++)
    k.box(
      highJamb + ((west - highJamb) * j) / 7,
      (end + terrace) / 2,
      0.072,
      0.058,
      end - terrace,
      0.089,
      graphite
    )
  k.box((labEnd + west) / 2, (end + 18.06) / 2, -0.13, span, 18.06 - end, 0.249, graphite)
  k.box((labEnd + west) / 2, 17.012, -3.42, span, 2.039, 6.732, graphite)
  for (let i = 0; i < 2; i++) {
    const y = 11.975 + i * 3.385
    for (let j = 0; j < 4; j++) {
      const x = labEnd + 2.022 + j * 3.26
      panel(k, x, y, 0.032, 1.31, 2.38, 'glass:#638498')
      k.box(x, y, 0.068, 0.073, 2.381, 0.095, graphite)
      k.box(x, y + 0.691, 0.066, 1.311, 0.072, 0.091, graphite)
      if (j % 2 === 0) panel(k, x + 1.629, y, 0.03, 1.873, 2.499, 'glass:#94b8c1')
    }
  }
  for (const y of [10.264, 13.661, 17.058]) fins(k, y)
}

const detail: BuildingDetail = {
  id: 'w269589749',
  name: 'Department of Materials Science and Metallurgy',
  view: [-2190.3, -615.5, -2203, -603, 7.6],
  eaves,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    if (p.length !== 12) return false
    // The EA profile steps down to a low roof around the western end.
    // Follow the outer map to the join and leave the rear entrances alone.
    const corner: Vec2 = [-2287.652, -623.985],
      join: Vec2 = [-2290.61, -600.814]
    flatRoof(k, [...p.slice(0, 11), corner, join], eaves, 'metal:#898f91')
    flatRoof(k, [p[11], corner, join], terrace, 'metal:#858778')
    onEdge(k, corner, join, (w) => {
      k.box(0, (eaves + terrace) / 2, -0.07, w, eaves - terrace, 0.14, wall)
      for (const x of [-6.555, -3.598, 1.64, 4.597]) band(k, x, 12.043, 1.04, 6.42, 1)
    })
    const shell = (w: number, base: number, h: number) => {
      k.box(0, (h + base) / 2, -0.07, w + 0.012, h - base, 0.14, wall)
      k.box(0, h, 0, w + 0.022, 0.13, 0.22, graphite)
      k.box(0, (0.22 + base) / 2, 0.012, w, 0.22 - base, 0.045, 'stone:#868788')
    }
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face
      if (i === 10) {
        // Keep the north entrance at its own datum in the flat-ground viewer.
        const floor = k.scope === 'building' ? 3.64 : threshold(k, site, face, 30.46)
        k.at(-w / 2, 0, 0, 0, () => {
          k.at(labEnd / 2, 0, 0, 0, () => shell(labEnd, base, eaves))
          northLabs(k)
          plant(k, w)
          entrance(k, w, base, floor)
        })
        return
      }
      if (i === 11) {
        const deep = length(p[11], join)
        k.at((deep - w) / 2, 0, 0, 0, () => shell(deep, base, terrace))
        k.at(deep / 2, 0, 0, 0, () => shell(w - deep, base, eaves))
      } else shell(w, base, eaves)
      if (i === 0 || i === 9) {
        grains(k, w)
        band(k, 0, 14.33, w - 1.6, 1.7, Math.round(w / 1.55))
      } else if (w > 6) {
        const n = Math.round(w / 5.5)
        for (let j = 0; j < n; j++) {
          if (i === 11 && j < 5) continue
          const span = w / n,
            x = span * (j + 0.5) - w / 2
          if (i === 6) band(k, x, 2.09, span - 0.56, 3.25, 3)
          else if (j % 3 === 1) louvres(k, x, 2.2, span - 1.18, 2.15, 10, graphite)
          for (const y of [6.38, 10.17, 13.94]) {
            if ((i === 11 || i === 1) && j % 4 === 0) continue
            band(k, x, y, span * 0.692, 2.44, 3)
          }
          k.box(x + span * 0.45, 9.92, 0.118, 0.278, 11.8, 0.355, wall)
        }
        if (i === 7) {
          // Private W107-B (n2747726332), distinct from the main doors.
          const u = -1.39
          k.at(u, threshold(k, site, face, u), 0, 0, () => labServiceDoor(k))
        }
      }
    })
    return true
  },
}
export default detail
