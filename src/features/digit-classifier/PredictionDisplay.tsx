interface PredictionDisplayProps {
  digit: number
  confidence: number
  probabilities: Array<{ digit: number; probability: number }>
}

const PredictionDisplay = ({ digit, confidence, probabilities }: PredictionDisplayProps) => (
  <div className="box-border rounded-[18px] border border-white/10 bg-black-200 p-5 text-white sm:p-[22px]">
    <div className="mb-[18px] flex items-baseline justify-between gap-4">
      <strong className="text-[30px] text-white">Prediction: {digit}</strong>
      <span className="text-[14px] text-secondary">{(confidence * 100).toFixed(1)}%</span>
    </div>

    <h3 className="mb-4 text-[18px] font-semibold text-[#dfd9ff]">Top 5 Probabilities</h3>
    <div className="grid gap-[11px]">
      {probabilities.map(({ digit: predictedDigit, probability }, index) => (
        <div
          key={predictedDigit}
          className="grid grid-cols-[22px_1fr_64px] items-center gap-2.5"
        >
          <span className="text-[12px] text-secondary">{index + 1}</span>
          <div className="h-[7px] overflow-hidden rounded-full bg-[#211d3b]">
            <div
              className={`h-full rounded-full ${index === 0 ? 'bg-[#804dee]' : 'bg-[#56506f]'}`}
              style={{ width: `${probability * 100}%` }}
            />
          </div>
          <strong className="text-right text-[13px] text-[#dfd9ff]">
            {predictedDigit}: {(probability * 100).toFixed(1)}%
          </strong>
        </div>
      ))}
    </div>
  </div>
)

export default PredictionDisplay
