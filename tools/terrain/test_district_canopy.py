"""Small controls for the district survey. No EA archives or network needed."""
import unittest
from contextlib import ExitStack

import numpy as np
from rasterio.io import MemoryFile
from rasterio.transform import from_origin
import shapely as s

from district_canopy import crop, grantchester, road_margin, windows
from west_canopy import choose, measure


class DistrictCanopyTests(unittest.TestCase):
    def test_sheet_join(self):
        # Keep the EA float32 nodata sentinel distinct from valid zero heights.
        with ExitStack() as stack:
            tiles = []
            for i in range(2):
                stream = stack.enter_context(MemoryFile())
                tile = stack.enter_context(stream.open(
                    driver='GTiff', width=4, height=3, count=1, dtype='float32', crs='EPSG:27700',
                    transform=from_origin(100 + 4*i, 10, 1, 1), nodata=np.finfo('float32').min))
                tile.write(np.full((3, 4), i, dtype='float32'), 1)
                tiles.append(tile)
            np.testing.assert_array_equal(crop(tiles, (102, 8, 106, 10)), [[0, 0, 1, 1]]*2)
            with self.assertRaisesRegex(ValueError, 'Incomplete survey'):
                crop(tiles, (102, 8, 109, 10))

    def test_window_join(self):
        # A crown just inside the lower right window reaches across both seams.
        def centres(step):
            for left, bottom, right, top in windows(s.box(0, 0, 64, 64), step):
                y, x = np.mgrid[top-1:bottom-1:-1, left:right]
                distance = (x-32)**2 + (y-31)**2
                first = np.where(distance <= 36, 16 - .2*distance, 0).astype('float32')
                ground = np.zeros_like(first)
                for _, i, j, h, r in measure(ground, first, ground):
                    yield left+j, top-i-1, h, r

        whole, = centres(64)
        self.assertEqual(whole[:2], (32, 31))
        self.assertEqual(list(centres(32)), [whole])

    def test_local_clearance(self):
        stems = [(-1013, 1756), (-1208, 2042), (-1430, 2905), (-1531, 2803)]
        rows = [(x, z, 14, 5) for x, z in stems + [(-1210, 2034)]]
        result = choose(rows, s.box(-1600, 1700, -1000, 3000).covers, grantchester(), [], [])
        self.assertEqual(result, [[-12100, 20340, 140, 50]])
        self.assertGreaterEqual(road_margin({'highway': 'cycleway'}), 2.5)
        self.assertGreaterEqual(road_margin({'highway': 'footway', 'bridge': 'yes'}), 5)
        self.assertGreater(road_margin({'highway': 'service', 'width': '9.5'}), 4.75)


if __name__ == '__main__':
    unittest.main()
