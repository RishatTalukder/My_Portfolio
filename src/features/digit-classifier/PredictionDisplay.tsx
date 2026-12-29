interface PredictionDisplayProps {
  digit: number
  confidence: number
  probabilities: Array<{ digit: number; probability: number }>
}

const PredictionDisplay = ({ digit, confidence, probabilities }: PredictionDisplayProps) => (
  <div
    style={{
      border: '1px solid rgba(170, 166, 195, 0.24)',
      borderRadius: '18px',
      padding: '22px',
      background: '#090325',
      color: '#f3f3f3',
      boxSizing: 'border-box',
    }}
  >
    <div
      style={{
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        gap: '16px',
        marginBottom: '18px',
      }}
    >
      <strong style={{ fontSize: '30px', color: '#fff' }}>Prediction: {digit}</strong>
      <span style={{ color: '#aaa6c3', fontSize: '14px' }}>
        {(confidence * 100).toFixed(1)}%
      </span>
    </div>
    <h3
      style={{
        color: '#dfd9ff',
        fontSize: '18px',
        fontWeight: 600,
        marginBottom: '16px',
      }}
    >
      Top 5 Probabilities
    </h3>
    <div style={{ display: 'grid', gap: '11px' }}>
      {probabilities.map(({ digit: predictedDigit, probability }, index) => (
        <div
          key={predictedDigit}
          style={{
            display: 'grid',
            gridTemplateColumns: '22px 1fr 64px',
            gap: '10px',
            alignItems: 'center',
          }}
        >
          <span style={{ color: '#aaa6c3', fontSize: '12px' }}>{index + 1}</span>
          <div
            style={{
              height: '7px',
              background: '#211d3b',
              borderRadius: '999px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${probability * 100}%`,
                height: '100%',
                background: index === 0 ? '#804dee' : '#56506f',
                borderRadius: '999px',
              }}
            />
          </div>
          <strong style={{ color: '#dfd9ff', fontSize: '13px', textAlign: 'right' }}>
            {predictedDigit}: {(probability * 100).toFixed(1)}%
          </strong>
        </div>
      ))}
    </div>
  </div>
)

export default PredictionDisplay
