// Survey coordinates are metres in the game frame. Keep colours in linear
// light until the tile encoder quantises them for transport.
export type Point = [number, number, number]
export type RGB = [number, number, number]
// A solid face only needs one colour. Adjacent leaf faces can share a
// vertex shade at each corner, with no change to the on-disk layout.
export type TriangleSink = (a: Point, b: Point, c: Point, colour: RGB, atB?: RGB, atC?: RGB) => void
