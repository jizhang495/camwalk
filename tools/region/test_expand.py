"""Offline checks for partial openings and the complete approved travel ring."""

import unittest

import shapely as s

from expand import CATALOGUE, GEO, block_ids, load, perimeter, polygons


class PerimeterTest(unittest.TestCase):
    def test_partial_opening_keeps_the_current_walk_and_removes_internal_edges(self):
        current = s.box(-20, -10, 0, 10)
        areas = {'D01': s.box(0, -10, 5, 10), 'D02': s.box(5, -10, 8, 10)}
        ring = perimeter(current, areas, {'D01'})
        self.assertEqual(ring[0], (-20, -10))
        self.assertNotEqual(ring[0], ring[-1])
        opened = s.Polygon(ring)
        self.assertTrue(opened.equals(s.box(-20, -10, 5, 10)))
        self.assertTrue(opened.exterior.is_ccw)  # clockwise when south is down
        self.assertEqual(perimeter(opened, areas, {'D01'}), ring)

    def test_incomplete_walks_are_rejected(self):
        current = s.box(0, 0, 10, 10)
        areas = {'far': s.box(25, 0, 30, 5),
                 'loop': s.box(10, 0, 20, 10) - s.box(13, 2, 17, 8)}
        for selection in ('far', 'loop', 'typo'):
            with self.subTest(selection=selection), self.assertRaises(ValueError):
                perimeter(current, areas, {selection})

    def test_full_opening_replaces_old_spurs_and_covers_the_catalogue(self):
        projection = load(GEO / 'city.json')['projection']
        areas = {k: area for k, area, _ in polygons(CATALOGUE / 'districts.geojson', projection)}
        approved = s.union_all(list(areas.values()))
        ids = set(areas)
        ring = perimeter(approved.envelope, areas, ids)
        opened = s.Polygon(ring)
        # The playable ring rounds at centimetres and drops sub-step joins.
        self.assertTrue(opened.buffer(.5).covers(approved))
        self.assertTrue(approved.buffer(.5).covers(opened))
        self.assertEqual(perimeter(opened, areas, ids), ring)
        self.assertTrue(block_ids({'D04'}) >= {'w34617230', 'w108883430', 'w82623473'})


if __name__ == '__main__':
    unittest.main()
