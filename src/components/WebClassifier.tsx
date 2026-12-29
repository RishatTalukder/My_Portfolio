import { useRef } from 'react'
import DrawingCanvas, { type DrawingCanvasHandle } from '../features/digit-classifier/DrawingCanvas'
import PredictionDisplay from '../features/digit-classifier/PredictionDisplay'
import { useDigitClassifier } from '../features/digit-classifier/useDigitClassifier'

const WebClassifier = () => {
  const canvasRef = useRef<DrawingCanvasHandle>(null)
  const {
    isLoading,
    loadError,
    inferenceError,
    prediction,
    clearPrediction,
    predict,
  } = useDigitClassifier()

  const clearCanvas = () => {
    canvasRef.current?.clear()
    clearPrediction()
  }

  return (
    <section
      aria-labelledby="digit-classifier-title"
      style={{
        padding: '72px 24px',
        background: '#050816',
      }}
    >
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
        <div style={{ marginBottom: '28px' }}>
          <p
            style={{
              color: '#aaa6c3',
              fontSize: '14px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              marginBottom: '8px',
            }}
          >
            Interactive experiment
          </p>
          <h2
            id="digit-classifier-title"
            style={{
              color: '#fff',
              fontSize: 'clamp(34px, 5vw, 52px)',
              lineHeight: 1.1,
              fontWeight: 900,
              margin: 0,
            }}
          >
            Handwritten digit classifier
          </h2>
        </div>

        <div
          style={{
            border: '1px solid rgba(170, 166, 195, 0.28)',
            borderRadius: '28px',
            padding: 'clamp(22px, 4vw, 38px)',
            background: '#100d25',
            boxShadow: '0 35px 120px -30px rgba(33, 30, 53, 0.9)',
          }}
        >
          {isLoading ? (
            <p role="status" style={{ color: '#dfd9ff', textAlign: 'center', padding: '80px 0' }}>
              Model is loading…
            </p>
          ) : loadError ? (
            <p role="alert" style={{ color: '#ffb4c4', textAlign: 'center', padding: '80px 0' }}>
              Could not load the ONNX model: {loadError}
            </p>
          ) : (
            <>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
                  gap: 'clamp(24px, 5vw, 56px)',
                  alignItems: 'start',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      color: '#dfd9ff',
                      fontSize: '22px',
                      fontWeight: 700,
                      textAlign: 'center',
                      marginBottom: '16px',
                    }}
                  >
                    Model is Ready
                  </div>
                  <div
                    style={{
                      border: '1px solid rgba(170, 166, 195, 0.28)',
                      borderRadius: '20px',
                      padding: '12px',
                      background: '#050816',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      overflow: 'hidden',
                      width: '100%',
                      maxWidth: '304px',
                      aspectRatio: '1',
                      margin: '0 auto',
                      boxSizing: 'border-box',
                    }}
                  >
                    <DrawingCanvas ref={canvasRef} onDraw={predict} />
                  </div>
                  <p
                    style={{
                      color: '#aaa6c3',
                      fontSize: '13px',
                      textAlign: 'center',
                      marginTop: '12px',
                    }}
                  >
                    Draw a digit with your mouse or touch.
                  </p>
                </div>

                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      color: '#dfd9ff',
                      fontSize: '22px',
                      fontWeight: 700,
                      marginBottom: '16px',
                    }}
                  >
                    Prediction:
                  </div>
                  {prediction ? (
                    <PredictionDisplay
                      digit={prediction.digit}
                      confidence={prediction.confidence}
                      probabilities={prediction.probabilities}
                    />
                  ) : (
                    <div
                      style={{
                        minHeight: '250px',
                        border: '1px solid rgba(170, 166, 195, 0.24)',
                        borderRadius: '18px',
                        padding: '24px',
                        background: '#090325',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#aaa6c3',
                        textAlign: 'center',
                      }}
                    >
                      <div>
                        <div style={{ color: '#dfd9ff', fontSize: '18px', marginBottom: '8px' }}>
                          Top 5 Probabilities
                        </div>
                        Draw on the canvas to see the model output.
                      </div>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={clearCanvas}
                    style={{
                      width: '100%',
                      marginTop: '18px',
                      padding: '14px 20px',
                      border: '1px solid #804dee',
                      borderRadius: '14px',
                      background: '#151030',
                      color: '#fff',
                      fontFamily: 'inherit',
                      fontSize: '15px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Clear canvas
                  </button>
                </div>
              </div>
              {inferenceError && (
                <p role="alert" style={{ color: '#ffb4c4', marginTop: '18px', textAlign: 'center' }}>
                  {inferenceError}
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default WebClassifier
