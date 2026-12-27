import { arcadePoint, hallPoint } from '../arcadePlan'

// Eye-height checks for tools/atlas/render.mjs --blocks. The shop and
// exit angles follow Chapman Taylor's October 2026 photographs.
export const arcadeViews = [
  { name: 'arcade-street', pos: [366.45, -28.58], view: arcadePoint(0.1, 0), pitch: 0.08, zoom: 1.275 },
  { name: 'arcade-doors', pos: arcadePoint(0, -5.43), view: arcadePoint(0, -10), pitch: 0.035 },
  { name: 'arcade-hall', pos: hallPoint(-1.42, 12.6), view: hallPoint(-0.35, 30), pitch: 0.285 },
  { name: 'arcade-display', pos: hallPoint(1.25, 11.8), view: hallPoint(4.27, 16), pitch: 0.1, zoom: 1.08 },
  { name: 'arcade-vault', pos: hallPoint(-0.7, 22.2), view: hallPoint(-0.3, 51), pitch: 0.79 },
  { name: 'arcade-bridges', pos: hallPoint(-0.6, 48.7), view: hallPoint(0.12, 65), pitch: 0.316 },
  { name: 'arcade-turn', pos: hallPoint(0, 61.5), view: hallPoint(0.25, 24), pitch: 0.2 },
  { name: 'arcade-exit', pos: hallPoint(-2.34, 23.9), view: hallPoint(-0.67, 18.14), pitch: 0.194, zoom: 1.1 },
  { name: 'arcade-glass', pos: hallPoint(-0.71, 12.45), view: arcadePoint(0, -1), pitch: 0.04 },
]
