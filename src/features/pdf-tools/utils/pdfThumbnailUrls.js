/** Revoke blob object URLs created for PDF page thumbnails. */
export function revokePdfThumbnails(thumbnails) {
  if (!Array.isArray(thumbnails)) return
  for (const thumb of thumbnails) {
    if (thumb?.objectUrl) {
      URL.revokeObjectURL(thumb.objectUrl)
    }
  }
}