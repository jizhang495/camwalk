import { arcadeFloor, arcadePoint, hallPoint } from '../arcadePlan'
import { jlHeights } from './jlPlan'

function level(name: string, floor: number, x: number, s: number, u: number, v: number, pitch: number) {
  return { name, pos: hallPoint(x, s), view: hallPoint(u, v), pitch, feet: arcadeFloor + jlHeights[floor + 1] }
}

// Eye-height checks for tools/atlas/render.mjs --blocks. The first
// shop and exit angles follow Chapman Taylor’s October 2026 photographs.
// Later views follow the court, covered link and each street entrance.
export const arcadeViews = [
  { name: 'arcade-street', pos: [366.45, -28.58], view: arcadePoint(0.1, 0), pitch: 0.08, zoom: 1.275 },
  { name: 'arcade-doors', pos: arcadePoint(0, -5.43), view: arcadePoint(0, -10), pitch: 0.035 },
  { name: 'arcade-hall', pos: hallPoint(-1.42, 12.6), view: hallPoint(-0.35, 30), pitch: 0.285 },
  { name: 'arcade-display', pos: hallPoint(1.25, 11.8), view: hallPoint(4.27, 16), pitch: 0.1, zoom: 1.08 },
  { name: 'arcade-vault', pos: hallPoint(-0.7, 22.2), view: hallPoint(-0.3, 51), pitch: 0.79 },
  { name: 'arcade-bridges', pos: hallPoint(-0.6, 48.7), view: hallPoint(0.12, 65), pitch: 0.316 },
  { name: 'arcade-underpass', pos: hallPoint(0.1, 58.8), view: hallPoint(0, 73), pitch: 0.055 },
  { name: 'arcade-court', pos: hallPoint(2.2, 91.1), view: hallPoint(-5, 72.5), pitch: 0.29, zoom: 0.85 },
  { name: 'arcade-escalators', pos: hallPoint(5.4, 81.4), view: hallPoint(7.7, 68), pitch: 0.22 },
  { name: 'arcade-mall', pos: hallPoint(4.6, 84.45), view: hallPoint(44, 94.1), pitch: 0.23 },
  { name: 'arcade-shops', pos: hallPoint(64.6, 97.6), view: hallPoint(49.4, 84.5), pitch: 0.16, zoom: 1.25 },
  { name: 'arcade-link', pos: hallPoint(67.1, 99), view: hallPoint(82.1, 100.3), pitch: 0.1 },
  { name: 'arcade-lion', pos: hallPoint(99.5, 108.6), view: hallPoint(106, 101), pitch: 0.29 },
  { name: 'arcade-petty', pos: [197.8, -132.78], view: [198.11, -128.02], pitch: 0.32 },
  { name: 'arcade-church', pos: [276.71, -97.5], view: [272.44, -94.89], pitch: 0.09 },
  { name: 'arcade-fisher', pos: hallPoint(90.55, 132.15), view: hallPoint(91.67, 126), pitch: 0.1 },
  { name: 'arcade-north', pos: hallPoint(90.35, 131.1), view: hallPoint(85.2, 131.7), pitch: 0.12 },
  { name: 'arcade-turn', pos: hallPoint(0, 61.5), view: hallPoint(0.25, 24), pitch: 0.2 },
  { name: 'arcade-exit', pos: hallPoint(-2.34, 23.9), view: hallPoint(-0.67, 18.14), pitch: 0.194, zoom: 1.1 },
  { name: 'arcade-glass', pos: hallPoint(-0.71, 12.45), view: arcadePoint(0, -1), pitch: 0.04 },
  // The same pin can have five different eye heights. Pass the desired
  // level to the normal walking query, including on the sloping links.
  level('arcade-gallery', 1, 13.75, 87, 3, 84, 0.12),
  level('arcade-court-bridge', 2, 12.75, 88, 5, 72, -0.18),
  level('arcade-library', 1, 75.9, 99, 76.1, 109, 0.07),
  level('arcade-lion-gallery', 1, 112, 96.12, 86.75, 96.12, 0.055),
  level('arcade-store', 0, 0.5, 82, -10.55, 79.125, 0.13),
  level('arcade-menswear', -1, -30, 24.5, -36.1, 37, 0.02),
  level('arcade-beauty', 0, -19, 57, -22.4, 37, 0.055),
  level('arcade-lifts', 0, -41.5, 26, -41.5, 17, 0.06),
  level('arcade-fashion', 1, -20.3, 54, -24.5, 43, 0.03),
  level('arcade-lighting', 2, -29.2, 40.6, -24.5, 39.8, 0.015),
  level('arcade-espresso', 3, -32.8, 47, -35.2, 52, 0.04),
  level('arcade-store-well', 3, -44, 39, -53, 30, -0.22),
]
