import { useCallback, useState } from 'react'
import { validatePdfFile } from '../utils/validation'
import { loadPdfFromArrayBuffer } from '../services/pdfLibLoad'
import { pdfErrorKey } from '../utils/pdfDownload'

export function usePdfFile() {
  const [file, setFile] = useState(null)
  const [buffer, setBuffer] = useState(null)
  const [pageCount, setPageCount] = useState(0)
  const [errorKey, setErrorKey] = useState(null)
  const [loading, setLoading] = useState(false)

  const reset = useCallback(() => {
    setFile(null)
    setBuffer(null)
    setPageCount(0)
    setErrorKey(null)
    setLoading(false)
  }, [])

  const selectFile = useCallback(async (next) => {
    const validation = validatePdfFile(next)
    if (!validation.ok) {
      setErrorKey(validation.errorKey)
      return
    }
    setLoading(true)
    setErrorKey(null)
    try {
      const buf = await next.arrayBuffer()
      const pdf = await loadPdfFromArrayBuffer(buf)
      setFile(next)
      setBuffer(buf)
      setPageCount(pdf.getPageCount())
    } catch (err) {
      setFile(null)
      setBuffer(null)
      setPageCount(0)
      setErrorKey(pdfErrorKey(err))
    } finally {
      setLoading(false)
    }
  }, [])

  return { file, buffer, pageCount, errorKey, loading, selectFile, reset, setErrorKey }
}