import { pdfjsLib } from '../utils/pdfjsSetup'
import { destroyPdfDocument, destroyPdfLoadingTask } from '../utils/pdfjsCleanup'

export async function renderPdfPagesToJpeg(buffer, pageIndices, scale = 1.5, onProgress) {
  const data = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer)
  const loadingTask = pdfjsLib.getDocument({ data })
  let pdf

  try {
    pdf = await loadingTask.promise
    const results = []
    const total = pageIndices.length

    for (let idx = 0; idx < pageIndices.length; idx += 1) {
      const pageNum = pageIndices[idx]
      onProgress?.(idx + 1, total)
      const page = await pdf.getPage(pageNum + 1)
      const viewport = page.getViewport({ scale })
      const canvas = document.createElement('canvas')
      canvas.width = viewport.width
      canvas.height = viewport.height
      const ctx = canvas.getContext('2d')
      if (!ctx) throw new Error('canvasUnsupported')

      const renderTask = page.render({ canvasContext: ctx, viewport })
      await renderTask.promise

      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('blobFailed'))), 'image/jpeg', 0.92)
      })
      canvas.width = 0
      canvas.height = 0
      results.push({ page: pageNum + 1, blob })
    }

    return results
  } finally {
    if (pdf) await destroyPdfDocument(pdf)
    destroyPdfLoadingTask(loadingTask)
  }
}