import { useCallback, useState } from 'react'
import { generateQrDataUrl, generateQrSvg } from '../services/qrGenerate'

export function useQrCodeImage() {
  const [dataUrl, setDataUrl] = useState(null)
  const [svg, setSvg] = useState(null)
  const [errorKey, setErrorKey] = useState(null)
  const [generating, setGenerating] = useState(false)

  const generate = useCallback(async (payload) => {
    if (!payload) {
      setErrorKey('emptyFile')
      setDataUrl(null)
      setSvg(null)
      return
    }
    setGenerating(true)
    setErrorKey(null)
    try {
      const [url, svgStr] = await Promise.all([
        generateQrDataUrl(payload),
        generateQrSvg(payload).catch(() => null),
      ])
      setDataUrl(url)
      setSvg(svgStr)
    } catch {
      setErrorKey('processingFailed')
      setDataUrl(null)
      setSvg(null)
    } finally {
      setGenerating(false)
    }
  }, [])

  const reset = useCallback(() => {
    setDataUrl(null)
    setSvg(null)
    setErrorKey(null)
  }, [])

  return { dataUrl, svg, errorKey, generating, generate, reset, setErrorKey }
}