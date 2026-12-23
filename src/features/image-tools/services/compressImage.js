import imageCompression from 'browser-image-compression'

/**
 * @param {File} file
 * @param {{ maxSizeMB?: number, initialQuality?: number, maxWidthOrHeight?: number }} options
 */
export async function compressImageFile(file, options = {}) {
  const { initialQuality = 0.8, maxWidthOrHeight = 4096 } = options
  return imageCompression(file, {
    maxSizeMB: options.maxSizeMB,
    initialQuality,
    maxWidthOrHeight,
    useWebWorker: true,
    fileType: file.type || undefined,
  })
}

/** Best-effort loop toward target bytes (not guaranteed). */
export async function compressToTargetKb(file, targetKb, maxWidthOrHeight = 4096) {
  const targetBytes = targetKb * 1024
  let quality = 0.92
  let best = file
  const minQuality = 0.35

  while (quality >= minQuality) {
    const result = await compressImageFile(file, {
      initialQuality: quality,
      maxWidthOrHeight,
      maxSizeMB: Math.max(targetKb / 1024, 0.05),
    })
    best = result
    if (result.size <= targetBytes) break
    quality -= 0.08
  }
  return best
}