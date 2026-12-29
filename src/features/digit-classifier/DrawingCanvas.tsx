import { useEffect, useRef, useState } from 'react'

interface DrawingCanvasProps {
  onDraw: (canvas: HTMLCanvasElement) => void
  onClear: () => void
}

type DrawingEvent = React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>

const CANVAS_SIZE = 280
const STROKE_WIDTH = 16

const DrawingCanvas = ({ onDraw, onClear }: DrawingCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const contextRef = useRef<CanvasRenderingContext2D | null>(null)
  const [isDrawing, setIsDrawing] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    canvas.width = CANVAS_SIZE
    canvas.height = CANVAS_SIZE

    const context = canvas.getContext('2d', { willReadFrequently: true })
    if (!context) return

    context.fillStyle = 'black'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.strokeStyle = 'white'
    context.lineWidth = STROKE_WIDTH
    contextRef.current = context
  }, [])

  const getCoordinates = (event: DrawingEvent) => {
    const canvas = canvasRef.current
    if (!canvas) return null

    const rect = canvas.getBoundingClientRect()
    const point = 'touches' in event.nativeEvent
      ? event.nativeEvent.touches[0]
      : event.nativeEvent
    if (!point) return null

    return {
      x: (point.clientX - rect.left) * (canvas.width / rect.width),
      y: (point.clientY - rect.top) * (canvas.height / rect.height),
    }
  }

  const startDrawing = (event: DrawingEvent) => {
    const context = contextRef.current
    const point = getCoordinates(event)
    if (!context || !point) return

    event.preventDefault()
    context.beginPath()
    context.moveTo(point.x, point.y)
    setIsDrawing(true)
  }

  const draw = (event: DrawingEvent) => {
    const context = contextRef.current
    const canvas = canvasRef.current
    const point = getCoordinates(event)
    if (!isDrawing || !context || !canvas || !point) return

    event.preventDefault()
    context.lineTo(point.x, point.y)
    context.stroke()
    onDraw(canvas)
  }

  const stopDrawing = () => {
    contextRef.current?.closePath()
    setIsDrawing(false)
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    const context = contextRef.current
    if (!canvas || !context) return

    context.fillStyle = 'black'
    context.fillRect(0, 0, canvas.width, canvas.height)
    onClear()
  }

  return (
    <>
      <div style={{ display: 'inline-block', border: '2px solid #333', borderRadius: '8px', overflow: 'hidden' }}>
        <canvas
          ref={canvasRef}
          aria-label="Drawing canvas"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          style={{ cursor: 'crosshair', display: 'block', touchAction: 'none' }}
        />
      </div>

      <div style={{ margin: '15px' }}>
        <button onClick={clearCanvas} style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
          Clear Canvas
        </button>
      </div>
    </>
  )
}

export default DrawingCanvas
