import * as T from 'three'
import { paintedSheet, type Kit } from '../kit'

// Painted boards and cut inscriptions of the east end of King Street.
type Painter = (ctx: CanvasRenderingContext2D, width: number, height: number) => void

/** A flat sheet with its own artwork, facing +Z or turned about the vertical. */
export function sheetSign(
  k: Kit,
  [x, y, z]: [number, number, number],
  w: number,
  h: number,
  perMetre: number,
  paint: Painter,
  { yaws = [0], clear = false, roughness = 0.6 } = {}
) {
  const width = Math.round(w * perMetre),
    height = Math.round(h * perMetre)
  const { map, onBeforeRender } = paintedSheet(width, height, (ctx) => paint(ctx, width, height), {
    anisotropy: 12,
  })
  const material = new T.MeshStandardMaterial({ map, roughness, alphaTest: clear ? 0.4 : 0 })
  material.onBeforeRender = onBeforeRender
  for (const yaw of yaws) {
    const mesh = new T.Mesh(new T.PlaneGeometry(w, h), material)
    mesh.rotation.y = yaw
    // The two faces of a hanging board stand clear of the board between them.
    mesh.position.set(x + z * Math.sin(yaw), y, z * Math.cos(yaw))
    k.mountSign(mesh)
  }
}

/** Centred lines on a slab of one colour, each with its own share of the height. */
export function inscription(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  ink: string,
  slab: string,
  lines: [text: string, size?: number, italic?: boolean][]
) {
  sheetSign(k, [x, y, z], w, h, 1100, (ctx, width, height) => {
    ctx.fillStyle = slab
    ctx.fillRect(0, 0, width, height)
    ctx.fillStyle = ink
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const total = lines.reduce((s, [, size = 1]) => s + size, 0)
    let from = 0
    for (const [text, size = 1, italic] of lines) {
      const step = (height * size) / total
      ctx.font = (italic ? 'italic ' : '') + '700 ' + step * 0.74 + 'px "Bodoni MT",Didot,Georgia,serif'
      ctx.fillText(text, width / 2, from + step / 2, width * 0.97)
      from += step
    }
  })
}

/** The bowed name over the door of the King Street Run: red letters with a white edge. */
export function bowedName(
  k: Kit,
  words: string,
  [x, foot, z]: [number, number, number],
  w: number,
  h: number,
  /** Height of a letter at a distance from the middle, in metres. */
  tall: (x: number) => number,
  board: string
) {
  sheetSign(
    k,
    [x, foot + h / 2, z],
    w,
    h,
    250,
    (ctx, width, height) => {
      const px = width / w,
        size = 100
      ctx.font = '800 ' + size + 'px Rockwell,"Roboto Slab","Bookman Old Style",Georgia,serif'
      ctx.textBaseline = 'alphabetic'
      ctx.lineJoin = 'round'
      const run = [...words].map((c) => ctx.measureText(c).width + 7),
        // Letters grow wider as well as taller towards the middle.
        spread = (width - 16) / run.reduce((s, n) => s + n, 0),
        cap = Math.abs(ctx.measureText('E').actualBoundingBoxAscent) || size * 0.7
      // The board behind the letters, up to its bowed edge.
      ctx.fillStyle = board
      ctx.beginPath()
      ctx.moveTo(0, height)
      for (let i = 0; i <= 60; i++)
        ctx.lineTo((width * i) / 60, height - (tall(w * (i / 60 - 0.5)) + 0.13) * px)
      ctx.lineTo(width, height)
      ctx.fill()
      let from = 8
      ;[...words].forEach((c, i) => {
        const wide = run[i] * spread,
          up = tall((from + wide / 2 - width / 2) / px) * px
        ctx.save()
        ctx.translate(from, height - 6)
        ctx.scale(spread, up / cap)
        ctx.lineWidth = 11
        ctx.strokeStyle = '#f2ece2'
        ctx.strokeText(c, 3.5, 0)
        ctx.fillStyle = '#c3262a'
        ctx.fillText(c, 3.5, 0)
        ctx.restore()
        from += wide
      })
    },
    { clear: true }
  )
}
