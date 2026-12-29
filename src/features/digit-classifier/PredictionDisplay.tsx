interface PredictionDisplayProps {
  digit: number
  confidence: number
}

const PredictionDisplay = ({ digit, confidence }: PredictionDisplayProps) => (
  <div style={{ marginTop: '20px', fontSize: '24px' }}>
    <strong>Prediction: {digit}</strong>
    <div style={{ fontSize: '16px', color: '#666', marginTop: '5px' }}>
      Confidence: {(confidence * 100).toFixed(1)}%
    </div>
  </div>
)

export default PredictionDisplay
