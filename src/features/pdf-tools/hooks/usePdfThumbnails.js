import { useCallback, useEffect, useRef, useState } from 'react'
import { generatePdfThumbnails } from '../services/pdfThumbnails'
import { pdfErrorKey } from '../utils/pdfDownload'
import { revokePdfThumbnails } from '../utils/pdfThumbnailUrls'

export function usePdfThumbnails() {
  const [thumbnails, setThumbnails] = useState([])
  const [loading, setLoading] = useState(false)
  const [previewProgress, setPreviewProgress] = useState(null)
  const [truncated, setTruncated] = useState(false)
  const [errorKey, setErrorKey] = useState(null)
  const thumbnailsRef = useRef(thumbnails)
  const abortRef = useRef(null)

  useEffect(() => {
    thumbnailsRef.current = thumbnails
  }, [thumbnails])

  useEffect(() => {
    return () => {
      abortRef.current?.abort()
      revokePdfThumbnails(thumbnailsRef.current)
    }
  }, [])

  const load = useCallback(async (buffer) => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setThumbnails((prev) => {
      revokePdfThumbnails(prev)
      return []
    })
    setLoading(true)
    setPreviewProgress(null)
    setErrorKey(null)
    try {
      const result = await generatePdfThumbnails(
        buffer,
        undefined,
        undefined,
        (current, total) => {
          if (!controller.signal.aborted) {
            setPreviewProgress({ current, total })
          }
        },
        controller.signal
      )
      if (controller.signal.aborted) {
        revokePdfThumbnails(result.thumbnails)
        return 0
      }
      setThumbnails(result.thumbnails)
      setTruncated(result.truncated)
      return result.pageCount
    } catch (err) {
      if (!controller.signal.aborted) {
        setThumbnails([])
        setErrorKey(pdfErrorKey(err))
      }
      return 0
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null
      }
      setLoading(false)
      setPreviewProgress(null)
    }
  }, [])

  const reset = useCallback(() => {
    abortRef.current?.abort()
    abortRef.current = null
    setThumbnails((prev) => {
      revokePdfThumbnails(prev)
      return []
    })
    setTruncated(false)
    setErrorKey(null)
  }, [])

  return { thumbnails, loading, previewProgress, truncated, errorKey, load, reset, setErrorKey }
}