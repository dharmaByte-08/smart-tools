import { useCallback, useEffect, useRef, useState } from 'react'

const SCANNER_DIV_ID = 'html5qr-reader'

export function useQrScanner() {
  const [result, setResult] = useState(null)
  const [errorKey, setErrorKey] = useState(null)
  const [cameraActive, setCameraActive] = useState(false)
  const [scanning, setScanning] = useState(false)
  const scannerRef = useRef(null)

  const stopCamera = useCallback(async () => {
    const instance = scannerRef.current
    scannerRef.current = null
    if (!instance) return
    try {
      try {
        await instance.stop()
      } catch {
        /* not running */
      }
      await instance.clear()
    } catch {
      /* ignore stop errors */
    }
    setCameraActive(false)
  }, [])

  useEffect(() => () => {
    stopCamera()
  }, [stopCamera])

  const startCamera = useCallback(async () => {
    if (cameraActive) return
    setErrorKey(null)
    setResult(null)
    setScanning(true)
    try {
      const { Html5Qrcode } = await import('html5-qrcode')
      const scanner = new Html5Qrcode(SCANNER_DIV_ID)
      scannerRef.current = scanner
      await scanner.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decoded) => {
          setResult(decoded)
        },
        () => {}
      )
      setCameraActive(true)
    } catch {
      setErrorKey('cameraDenied')
      await stopCamera()
    } finally {
      setScanning(false)
    }
  }, [cameraActive, stopCamera])

  const scanFile = useCallback(async (file) => {
    if (!file) return
    setErrorKey(null)
    setResult(null)
    setScanning(true)
    await stopCamera()
    let scanner
    try {
      const { Html5Qrcode } = await import('html5-qrcode')
      scanner = new Html5Qrcode(SCANNER_DIV_ID)
      const decoded = await scanner.scanFile(file, true)
      setResult(decoded)
    } catch {
      setErrorKey('qrNotFound')
    } finally {
      try {
        await scanner?.clear()
      } catch {
        /* ignore */
      }
      setScanning(false)
    }
  }, [stopCamera])

  const reset = useCallback(async () => {
    setResult(null)
    setErrorKey(null)
    await stopCamera()
  }, [stopCamera])

  return {
    result,
    errorKey,
    cameraActive,
    scanning,
    startCamera,
    stopCamera,
    scanFile,
    reset,
    scannerElementId: SCANNER_DIV_ID,
  }
}

export function isSecureCameraContext() {
  return typeof window !== 'undefined' && (window.isSecureContext || location.hostname === 'localhost')
}