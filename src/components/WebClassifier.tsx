import { useRef } from 'react'
import { motion } from 'framer-motion'
import DrawingCanvas, { type DrawingCanvasHandle } from '../features/digit-classifier/DrawingCanvas'
import PredictionDisplay from '../features/digit-classifier/PredictionDisplay'
import { useDigitClassifier } from '../features/digit-classifier/useDigitClassifier'
import { fadeIn, textVariant } from '../utils/motion'
import { styles } from '../styles'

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
    <motion.div
      variants={fadeIn('up', 'spring', 0.15, 0.9)}
      className="mt-16 w-full"
      aria-labelledby="digit-classifier-title"
    >
      <motion.div variants={textVariant()}>
        <h2 id="digit-classifier-title" className={styles.sectionHeadText}>
          Handwritten digit classifier
        </h2>
      </motion.div>

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="mt-3 max-w-3xl text-secondary text-[17px] leading-[30px]"
      >
        A small neural network trained on MNIST, running directly in your browser. Draw a digit
        and watch the prediction update in real time. This is part of another project where I try
        to generate images from a classification model.
      </motion.p>

      <motion.a
        variants={fadeIn('', '', 0.15, 1)}
        href="https://github.com/RishatTalukder/Generation_from_Classifiers"
        target="_blank"
        rel="noreferrer"
        aria-label="Open Generation from Classifiers GitHub repository"
        className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-tertiary px-4 py-2 text-[13px] font-medium text-[#dfd9ff] transition-colors hover:border-[#804dee] hover:text-white"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.34-3.79-1.34-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1.01 1.72 2.64 1.22 3.28.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.31 3.1 1.15a10.7 10.7 0 0 1 5.64 0c2.15-1.46 3.1-1.15 3.1-1.15.61 1.55.23 2.69.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.1v3.11c0 .3.21.65.78.54A11.2 11.2 0 0 0 12 .8Z" />
        </svg>
        View classifier project repository
      </motion.a>

      <motion.div
        variants={fadeIn('up', 'spring', 0.2, 1)}
        className="mt-10 rounded-[28px] border border-white/10 bg-tertiary p-5 sm:p-8 lg:p-10 shadow-card"
      >
        {isLoading ? (
          <p role="status" className="py-20 text-center text-[18px] text-[#dfd9ff]">
            Model is loading…
          </p>
        ) : loadError ? (
          <p role="alert" className="py-20 text-center text-[16px] text-pink-300">
            Could not load the ONNX model: {loadError}
          </p>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-14">
              <motion.article
                variants={fadeIn('right', 'spring', 0.25, 0.9)}
                className="min-w-0"
              >
                <h3 className="mb-4 text-center text-[22px] font-bold text-[#dfd9ff]">
                  Model is Ready
                </h3>
                <div className="mx-auto aspect-square w-full max-w-[304px] overflow-hidden rounded-[20px] border border-white/10 bg-primary p-3">
                  <DrawingCanvas ref={canvasRef} onDraw={predict} />
                </div>
                <p className="mt-3 text-center text-[13px] text-secondary">
                  Draw a digit with your mouse or touch.
                </p>
              </motion.article>

              <motion.article
                variants={fadeIn('left', 'spring', 0.3, 0.9)}
                className="min-w-0"
              >
                <h3 className="mb-4 text-[22px] font-bold text-[#dfd9ff]">Prediction:</h3>
                {prediction ? (
                  <PredictionDisplay
                    digit={prediction.digit}
                    confidence={prediction.confidence}
                    probabilities={prediction.probabilities}
                  />
                ) : (
                  <div className="flex min-h-[250px] items-center justify-center rounded-[18px] border border-white/10 bg-black-200 p-6 text-center text-secondary">
                    <div>
                      <p className="mb-2 text-[18px] text-[#dfd9ff]">Top 5 Probabilities</p>
                      Draw on the canvas to see the model output.
                    </div>
                  </div>
                )}
                <motion.button
                  type="button"
                  onClick={clearCanvas}
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-[18px] w-full rounded-[14px] border border-[#804dee] bg-tertiary px-5 py-3.5 font-bold text-white transition-colors hover:bg-[#211a42]"
                >
                  Clear canvas
                </motion.button>
              </motion.article>
            </div>

            {inferenceError && (
              <p role="alert" className="mt-[18px] text-center text-pink-300">
                {inferenceError}
              </p>
            )}
          </>
        )}
      </motion.div>
    </motion.div>
  )
}

export default WebClassifier
