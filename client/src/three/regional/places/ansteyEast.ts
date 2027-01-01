import { rigid, type Kit } from '../../kit'
import { granaryHouse } from '../ansteyGranary'
import { stableCourt } from '../ansteyStables'
import { highBarn, rearWing, rectoryWing } from '../ansteyRectory'
import { timberHouse } from '../ansteyTimber'
import { timberYard } from '../ansteyYard'
import type { Place } from '../placePainters'
import { gravelUV, pave } from '../placeParts'
import { east, yard, old, wing, stables, timber } from './plans/ansteyEast'

function inFrame(k: Kit, frame: typeof east, paint: (k: Kit) => void) {
  k.at(frame.origin[0], 0, frame.origin[1], frame.yaw, () => paint(k))
}

function garden(k: Kit) {
  const at = yard.at
  const patch = (
    l: number,
    r: number,
    b: number,
    f: number,
    finish: string,
    y = 0.041,
    uv?: typeof gravelUV
  ) => {
    pave(k, [at(l, b), at(l, f), at(r, f), at(r, b)], y, finish, uv)
  }
  const flags = 'flags:#ede0bf',
    gravel = 'looseGravel:#c5ac8f',
    bed = 'aggregate:#6b5136'
  const side = stables.screen[1]
  patch(0, side, 0, 0.993, flags, 0.128)
  patch(0, 8.182, 0.993, 4.178, flags)
  patch(8.182, 12.916, 0.993, 4.178, bed, 0.034, gravelUV)
  patch(12.916, side, 0.993, 15.962, flags, 0.128)
  patch(0, 10.188, 4.178, 6.692, flags)
  patch(10.188, 12.916, 4.178, 6.692, gravel, 0.041, gravelUV)
  patch(0, 6.314, 6.692, 11.306, bed, 0.034, gravelUV)
  patch(6.314, 7.901, 6.692, 15.962, gravel, 0.041, gravelUV)
  patch(7.901, 9.038, 6.692, 11.306, bed, 0.034, gravelUV)
  patch(9.038, 10.188, 6.692, 11.306, flags)
}

export default {
  homes: {
    w179316477: (k) => inFrame(k, east, granaryHouse),
    w133489276: (k) => {
      inFrame(k, yard, stableCourt)
      inFrame(k, old, rectoryWing)
    },
    w179316459: (k) => inFrame(k, old, highBarn),
    w694358216: (k) => inFrame(k, timber[0].frame, () => timberHouse(k, timber[0])),
    w694358217: (k) => inFrame(k, timber[1].frame, () => timberHouse(k, timber[1])),
  },
  *paint(k) {
    garden(k)
    yield
    timberYard(k)
    yield
    const [x, z] = old.at((wing[0] + wing[1]) / 2, (wing[2] + wing[3]) / 2)
    rigid(k, k.ground(x, z), () => inFrame(k, old, rearWing))
  },
} satisfies Place
