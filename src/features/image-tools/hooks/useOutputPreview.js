import { useCallback, useEffect, useRef, useState } from 'react'
import { revokeIfBlobUrl } from '../utils/imageHelpers'

export function useOutputPreview() {
  const [output, setOutput] = useState(null)
  const [outputUrl, setOutputUrl] = useState(null)
  const urlRef = useRef(null)

  const assign = useCallback((file) => {
    revokeIfBlobUrl(urlRef.current)
    urlRef.current = URL.createObjectURL(file)
    setOutput(file)
    setOutputUrl(urlRef.current)
  }, [])

  const clear = useCallback(() => {
    revokeIfBlobUrl(urlRef.current)
    urlRef.current = null
    setOutput(null)
    setOutputUrl(null)
  }, [])

  useEffect(() => () => revokeIfBlobUrl(urlRef.current), [])

  return { output, outputUrl, assign, clear }
}