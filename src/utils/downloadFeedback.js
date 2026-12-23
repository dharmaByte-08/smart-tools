/** Call after saveAs / download initiation succeeds (synchronous). */
export function notifyDownloadSuccess(showToast, message) {
  if (!showToast || !message) return
  showToast({ message, variant: 'success' })
}