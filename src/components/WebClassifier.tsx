import DrawingCanvas from '../features/digit-classifier/DrawingCanvas'
import PredictionDisplay from '../features/digit-classifier/PredictionDisplay'
import { useDigitClassifier } from '../features/digit-classifier/useDigitClassifier'

const WebClassifier
 = () => {
  const {
    isLoading,
    loadError,
    inferenceError,
    prediction,
    clearPrediction,
    predict,
  } = useDigitClassifier()

  return (
    <main style={{ textAlign: 'center', fontFamily: 'sans-serif', padding: '20px' }}>
      <h1>Life is a Race</h1>

      {isLoading ? (
        <p>Loading model...</p>
      ) : loadError ? (
        <p role="alert">Could not load the ONNX model: {loadError}</p>
      ) : (
        <>
          <p>✅ Model Ready! Draw below.</p>
          <DrawingCanvas onDraw={predict} onClear={clearPrediction} />
          {inferenceError && <p role="alert">{inferenceError}</p>}
          {prediction && (
            <PredictionDisplay
              digit={prediction.digit}
              confidence={prediction.confidence}
            />
          )}
        </>
      )}
    </main>
  )
}

export default WebClassifier

