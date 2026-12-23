import { pdfjsLib } from '../utils/pdfjsSetup'
import { PDF_MAX_PAGES_THUMBNAILS } from '@/constants/fileLimits'
import { destroyPdfDocument, destroyPdfLoadingTask } from '../utils/pdfjsCleanup'

const THUMB_JPEG_QUALITY = 0.75

async function canvasToObjectUrl(canvas) {
  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('blobFailed'))),
      'image/jpeg',
      THUMB_JPEG_QUALITY
    )
  })
  return URL.createObjectURL(blob)
}

export async function generatePdfThumbnails(
  buffer,
  maxPages = PDF_MAX_PAGES_THUMBNAILS,
  scale = 0.35,
  onProgress,
  signal
) {
  const data = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer)
  const loadingTask = pdfjsLib.getDocument({ data })
  let pdf

  try {
    pdf = await loadingTask.promise
    const count = Math.min(pdf.numPages, maxPages)
    const thumbs = []

    for (let i = 1; i <= count; i += 1) {
      if (signal?.aborted) break

      const page = await pdf.getPage(i)
      const viewport = page.getViewport({ scale })
      const canvas = document.createElement('canvas')
      canvas.width = viewport.width
      canvas.height = viewport.height
      const ctx = canvas.getContext('2d')
      if (!ctx) continue

      const renderTask = page.render({ canvasContext: ctx, viewport })
      try {
        await renderTask.promise
      } catch (err) {
        if (signal?.aborted) {
          try {
            renderTask.cancel()
          } catch {
            /* ignore */
          }
          break
        }
        throw err
      }

      if (signal?.aborted) break

      const objectUrl = await canvasToObjectUrl(canvas)
      thumbs.push({ pageIndex: i - 1, objectUrl })
      canvas.width = 0
      canvas.height = 0
      onProgress?.(i, count)
    }

    return { pageCount: pdf.numPages, thumbnails: thumbs, truncated: pdf.numPages > count }
  } finally {
    if (pdf) await destroyPdfDocument(pdf)
    destroyPdfLoadingTask(loadingTask)
  }
}