import { useCallback, useEffect, useRef, useState } from 'react'
import { loadDigitModel, predictDigit, type DigitPrediction } from './model'

export function useDigitClassifier() {
  const requestId = useRef(0)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [inferenceError, setInferenceError] = useState<string | null>(null)
  const [prediction, setPrediction] = useState<DigitPrediction | null>(null)

  useEffect(() => {
    let cancelled = false

    void loadDigitModel()
      .then(() => {
        if (!cancelled) setIsLoading(false)
      })
      .catch((cause: unknown) => {
        if (!cancelled) {
          setLoadError(cause instanceof Error ? cause.message : 'Could not load the ONNX model')
          setIsLoading(false)
        }
      })

    return () => {
      cancelled = true
      requestId.current += 1
    }
  }, [])

  const predict = useCallback((canvas: HTMLCanvasElement) => {
    const currentRequestId = ++requestId.current
    void predictDigit(canvas)
      .then((result) => {
        if (currentRequestId !== requestId.current) return
        setPrediction(result)
        setInferenceError(null)
      })
      .catch((cause: unknown) => {
        if (currentRequestId === requestId.current) {
          setInferenceError(cause instanceof Error ? cause.message : 'Prediction failed')
        }
      })
  }, [])

  const clearPrediction = useCallback(() => {
    requestId.current += 1
    setPrediction(null)
    setInferenceError(null)
  }, [])

  return {
    isLoading,
    loadError,
    inferenceError,
    prediction,
    predict,
    clearPrediction,
  }
}
