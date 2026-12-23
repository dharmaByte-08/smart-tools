import { useCallback, useEffect, useRef, useState } from 'react'
import { decodeImageFile, revokeIfBlobUrl } from '../utils/imageHelpers'
import { validateImageFile } from '../utils/validation'

export function useImageSource({ allowedMimes }) {
  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [meta, setMeta] = useState(null)
  const [errorKey, setErrorKey] = useState(null)
  const previewRef = useRef(null)

  const reset = useCallback(() => {
    revokeIfBlobUrl(previewRef.current)
    previewRef.current = null
    setFile(null)
    setPreviewUrl(null)
    setMeta(null)
    setErrorKey(null)
  }, [])

  const selectFile = useCallback(
    async (next) => {
      revokeIfBlobUrl(previewRef.current)
      previewRef.current = null
      setErrorKey(null)
      const validation = validateImageFile(next, { allowedMimes })
      if (!validation.ok) {
        setErrorKey(validation.errorKey)
        return
      }
      try {
        const decoded = await decodeImageFile(next)
        setFile(next)
        previewRef.current = decoded.previewUrl
        setPreviewUrl(decoded.previewUrl)
        setMeta({ width: decoded.width, height: decoded.height })
      } catch {
        setErrorKey('decodeFailed')
      }
    },
    [allowedMimes]
  )

  useEffect(() => () => revokeIfBlobUrl(previewRef.current), [])

  return { file, previewUrl, meta, errorKey, selectFile, reset, setErrorKey }
}