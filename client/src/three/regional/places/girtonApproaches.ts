import type { Place } from '../placePainters'
import { pave } from '../placeParts'

// Private drive ends in Girton, with lanes and building outlines from
// OSM at 60b48e4c. The short returns, shared drives and
// finishes are estimates between the kit paving and the existing footways.
const gravel = 'aggregate:#cdb892'
const tar = 'asphalt:#938e86'

export default {
  *paint(k) {
    // Girton Road. A 3.3 m drive between w238560399 and w238560398, with
    // the mouth flared towards the footway. Turn south-east at the back
    // to meet the two block paved entrances of w238560403 and w238560400.
    pave(
      k,
      [
        [-2048.37, -2727.53],
        [-2046.43, -2724.86],
        [-2068.42, -2708.85],
        [-2069.17, -2707.62],
        [-2071.84, -2711.12],
        [-2070.36, -2711.51],
      ],
      -0.029,
      tar
    )
    pave(
      k,
      [
        [-2045.63, -2729.53],
        [-2036.44, -2717.23],
        [-2038.91, -2715.43],
        [-2039.76, -2715.52],
        [-2045.93, -2723.99],
        [-2047.36, -2724.19],
        [-2046.67, -2724.89],
        [-2048.51, -2727.43],
      ],
      -0.022,
      gravel
    )
    yield

    // The short arm at the end of Wilderspin Close. The gravel widens
    // at the back to take the path to w238449227 beside the w172912839 drive.
    pave(
      k,
      [
        [-1972.13, -2678.13],
        [-1970.73, -2675.27],
        [-1970.32, -2673.58],
        [-1973.29, -2672.11],
        [-1975.73, -2677.06],
        [-1975.57, -2678.65],
        [-1974.31, -2679.3],
        [-1973.32, -2678.17],
      ],
      -0.029,
      gravel
    )
    yield

    // The drive at w204826647 turns onto the end of the Huntingdon Road
    // service lane, short of the cycle track.
    pave(
      k,
      [
        [-2011.38, -2385.57],
        [-2009.79, -2384.43],
        [-2010.57, -2383.33],
        [-2008.21, -2381.64],
        [-2008.64, -2381.04],
        [-2009.61, -2380.79],
        [-2010.21, -2380.98],
        [-2013.16, -2383.09],
      ],
      -0.029,
      tar
    )
    yield

    // The outer edge of the Bandon lane bend to the block paving of w918489014.
    pave(
      k,
      [
        [-1968, -2424.68],
        [-1970.24, -2425.78],
        [-1969.52, -2427.25],
        [-1967.52, -2425.73],
      ],
      -0.029,
      'herringbone:#b9a493'
    )
    yield

    // At the closed end of Bandon Road, the two garden paths from
    // w374251738 and w923977838 meet the transverse walk in margaretRoad.
    pave(
      k,
      [
        [-1934.68, -2354.77],
        [-1938, -2356.67],
        [-1943.93, -2362.53],
        [-1945.63, -2365.53],
        [-1947.15, -2366.39],
        [-1945.58, -2362.14],
        [-1944.35, -2361.55],
        [-1938.75, -2355.67],
        [-1935.28, -2353.63],
      ],
      -0.029,
      gravel
    )
    yield
  },
} satisfies Place
