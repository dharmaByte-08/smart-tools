import { loadHtmlImage } from './imageHelpers'

function toRadians(deg) {
  return (deg * Math.PI) / 180
}

function rotateSize(width, height, rotation) {
  const rot = toRadians(rotation)
  return {
    width: Math.abs(Math.cos(rot) * width) + Math.abs(Math.sin(rot) * height),
    height: Math.abs(Math.sin(rot) * width) + Math.abs(Math.cos(rot) * height),
  }
}

/** @returns {Promise<HTMLCanvasElement>} */
export async function getCroppedCanvas(imageSrc, pixelCrop, rotation = 0, flip = { horizontal: false, vertical: false }) {
  const image = await loadHtmlImage(imageSrc)
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvasUnsupported')

  const { width: boxW, height: boxH } = rotateSize(image.width, image.height, rotation)
  canvas.width = boxW
  canvas.height = boxH

  ctx.translate(boxW / 2, boxH / 2)
  ctx.rotate(toRadians(rotation))
  ctx.scale(flip.horizontal ? -1 : 1, flip.vertical ? -1 : 1)
  ctx.translate(-image.width / 2, -image.height / 2)
  ctx.drawImage(image, 0, 0)

  const out = document.createElement('canvas')
  const outCtx = out.getContext('2d')
  if (!outCtx) throw new Error('canvasUnsupported')
  out.width = pixelCrop.width
  out.height = pixelCrop.height
  outCtx.drawImage(
    canvas,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height
  )
  return out
}