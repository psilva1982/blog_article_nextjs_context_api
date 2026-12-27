'use client'

import { useEffect, useRef } from 'react'
import { useTheme } from './theme-context'

const STROKE = { light: '#1f2937', dark: '#f3f4f6' }

export function Sparkline({
  points,
  label,
}: {
  points: number[]
  label: string
}) {
  const { theme } = useTheme()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || points.length < 2) return

    const max = Math.max(...points, 1)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.strokeStyle = STROKE[theme]
    ctx.lineWidth = 2
    ctx.beginPath()
    points.forEach((point, i) => {
      const x = (i / (points.length - 1)) * canvas.width
      const y = canvas.height - (point / max) * canvas.height
      ctx.lineTo(x, y)
    })
    ctx.stroke()
  }, [points, theme]) // new theme, new drawing

  return (
    <canvas ref={canvasRef} width={240} height={60} role="img" aria-label={label} />
  )
}
