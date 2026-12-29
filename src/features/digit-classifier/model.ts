import * as ort from 'onnxruntime-web/wasm'

const MODEL_URL = `${import.meta.env.BASE_URL}model/trying.onnx`
const IMAGE_SIZE = 28
const CLASS_COUNT = 10

export interface DigitPrediction {
  digit: number
  confidence: number
  probabilities: Array<{ digit: number; probability: number }>
}

ort.env.wasm.numThreads = 1
ort.env.wasm.wasmPaths = {
  wasm: new URL(
    '../../../node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.wasm',
    import.meta.url,
  ).href,
}

let modelSessionPromise: Promise<ort.InferenceSession> | null = null
let resizeCanvas: HTMLCanvasElement | null = null

export function loadDigitModel(): Promise<ort.InferenceSession> {
  if (!modelSessionPromise) {
    modelSessionPromise = ort.InferenceSession.create(MODEL_URL, {
      executionProviders: ['wasm'],
    })
      .then(async (session) => {
        if (session.inputNames.length !== 1 || session.outputNames.length !== 1) {
          await session.release()
          throw new Error('Expected the ONNX model to have one input and one output')
        }
        return session
      })
      .catch((cause: unknown) => {
        modelSessionPromise = null
        throw cause
      })
  }
  return modelSessionPromise
}

function createInputTensor(canvas: HTMLCanvasElement): ort.Tensor {
  resizeCanvas ??= document.createElement('canvas')
  resizeCanvas.width = IMAGE_SIZE
  resizeCanvas.height = IMAGE_SIZE

  const context = resizeCanvas.getContext('2d', { willReadFrequently: true })
  if (!context) {
    throw new Error('Could not prepare the drawing for prediction')
  }

  context.imageSmoothingEnabled = true
  context.drawImage(canvas, 0, 0, IMAGE_SIZE, IMAGE_SIZE)
  const pixels = context.getImageData(0, 0, IMAGE_SIZE, IMAGE_SIZE)
  const inputData = new Float32Array(IMAGE_SIZE * IMAGE_SIZE)
  for (let i = 0; i < inputData.length; i += 1) {
    inputData[i] = pixels.data[i * 4] / 255
  }

  return new ort.Tensor('float32', inputData, [1, IMAGE_SIZE, IMAGE_SIZE, 1])
}

export async function predictDigit(canvas: HTMLCanvasElement): Promise<DigitPrediction> {
  const session = await loadDigitModel()
  const input = createInputTensor(canvas)
  const outputs = await session.run({ [session.inputNames[0]]: input })
  const scores = outputs[session.outputNames[0]]

  if (!scores || scores.dims.length !== 2 || scores.dims[0] !== 1 || scores.dims[1] !== CLASS_COUNT) {
    throw new Error('ONNX model returned an unexpected output shape')
  }
  if (!(scores.data instanceof Float32Array)) {
    throw new Error('ONNX model returned scores that are not float32')
  }

  let digit = 0
  for (let i = 1; i < scores.data.length; i += 1) {
    if (scores.data[i] > scores.data[digit]) digit = i
  }

  const maxScore = scores.data[digit]
  const exponentials = Array.from(scores.data, (score) => Math.exp(score - maxScore))
  const total = exponentials.reduce((sum, score) => sum + score, 0)
  const probabilities = exponentials
    .map((score, predictedDigit) => ({ digit: predictedDigit, probability: score / total }))
    .sort((a, b) => b.probability - a.probability)

  return {
    digit,
    confidence: probabilities.find((item) => item.digit === digit)?.probability ?? 0,
    probabilities: probabilities.slice(0, 5),
  }
}
