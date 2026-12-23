/** Best-effort teardown of PDF.js document and loading task instances. */
export async function destroyPdfDocument(pdf) {
  if (!pdf?.destroy) return
  try {
    await pdf.destroy()
  } catch {
    /* ignore — document may already be destroyed */
  }
}

export function destroyPdfLoadingTask(loadingTask) {
  if (!loadingTask?.destroy) return
  try {
    loadingTask.destroy()
  } catch {
    /* ignore */
  }
}