'use client'

import { useState, useEffect, useRef } from 'react'
import ToolPage, { primary } from '../../components/ToolPage'
import { sections, faqs } from './content'

type TestSpeed = 'slow' | 'medium' | 'fast' | 'veryfast'
type TestPattern = 'ufo' | 'squares' | 'text'

export default function ResponseTimeTestClient() {
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState<TestSpeed>('medium')
  const [pattern, setPattern] = useState<TestPattern>('ufo')
  const [showInstructions, setShowInstructions] = useState(true)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>(0)
  const positionRef = useRef<number>(0)

  // canvas pixels per second, so motion is the same on 60Hz and 240Hz screens
  const speeds = {
    slow: 120,
    medium: 240,
    fast: 360,
    veryfast: 480
  }

  useEffect(() => {
    if (isRunning && canvasRef.current) {
      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      let last: number | undefined
      const animate = (now: number) => {
        const seconds = last === undefined ? 0 : Math.min((now - last) / 1000, 0.1)
        last = now
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        
        // Update position
        positionRef.current += speeds[speed] * seconds
        if (positionRef.current > canvas.width + 100) {
          positionRef.current = -100
        }

        if (pattern === 'ufo') {
          drawUFO(ctx, positionRef.current, canvas.height / 2)
        } else if (pattern === 'squares') {
          drawSquares(ctx, positionRef.current, canvas.height / 2)
        } else {
          drawText(ctx, positionRef.current, canvas.height / 2)
        }

        animationRef.current = requestAnimationFrame(animate)
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isRunning, speed, pattern])

  const drawUFO = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    // UFO body
    ctx.fillStyle = '#888'
    ctx.beginPath()
    ctx.ellipse(x, y, 40, 15, 0, 0, Math.PI * 2)
    ctx.fill()
    
    // UFO dome
    ctx.fillStyle = '#aaa'
    ctx.beginPath()
    ctx.arc(x, y - 10, 20, 0, Math.PI, true)
    ctx.fill()
    
    // Window
    ctx.fillStyle = '#000'
    ctx.beginPath()
    ctx.arc(x, y - 10, 10, 0, Math.PI * 2)
    ctx.fill()
  }

  const drawSquares = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    const colors = ['#000', '#fff', '#f00', '#0f0', '#00f']
    colors.forEach((color, i) => {
      ctx.fillStyle = color
      ctx.fillRect(x + (i * 60), y - 25, 50, 50)
    })
  }

  const drawText = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    ctx.font = 'bold 48px Arial'
    ctx.fillStyle = '#000'
    ctx.fillText('RESPONSE TIME TEST', x, y)
  }

  const startTest = () => {
    positionRef.current = -100
    setIsRunning(true)
    setShowInstructions(false)
  }

  return (
    <ToolPage
      href="/response-time-test"
      title="Response Time Test"
      accent="Response Time"
      lead="Run a monitor response time test by eye: moving shapes to help you see ghosting and motion blur and compare overdrive settings. A visual check, not a millisecond measurement."
      limits={[
        'It does not measure response time in milliseconds.',
        'Some blur comes from how your eyes track a sample-and-hold screen, not from slow pixels.',
        'It does not measure input lag.',
        'Dropped browser frames can look like stutter that the monitor did not cause.',
      ]}
      sections={sections}
      faqs={faqs}
      cta={{ heading: 'Test Your Response Time Now', text: 'Watch the moving shape for trails and compare your overdrive settings.', label: 'Run UFO Test', onClick: () => { window.scrollTo({ top: 0, behavior: 'smooth' }); startTest() } }}
      relatedHeading="Related Gaming Monitor Tests"
      related={[
        ['/refresh-rate-test', 'Estimate your refresh rate and check for a 60Hz setting.'],
        ['/monitor-test', 'Eight visual tests: pixels, colors, uniformity, backlight bleed.'],
        ['/black-screen', 'Backlight bleed, IPS glow and black level in a dark room.'],
      ]}
    >
      <button type="button" onClick={isRunning ? () => setIsRunning(false) : startTest} className={`mb-5 ${primary}`}>
        {isRunning ? 'Stop Test' : 'Start UFO Test'}
      </button>
      {/* Test Canvas */}
      <div className="mb-5 rounded-2xl bg-brand-bg p-3">
        <canvas
          role="img"
          aria-label="Moving test pattern for spotting ghosting"
          ref={canvasRef}
          width={800}
          height={200}
          className="w-full rounded-lg border border-brand-line bg-gray-200"
        />
        
        {showInstructions && !isRunning && (
          <div className="text-center py-8 text-brand-muted">
            <p className="text-lg mb-2">Track the moving object with your eyes</p>
            <p>Look for trails (ghosting) or bright halos (inverse ghosting)</p>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="rt-pattern" className="block text-sm font-semibold mb-2">Test Pattern:</label>
          <select
            id="rt-pattern"
            value={pattern}
            onChange={(e) => setPattern(e.target.value as TestPattern)}
            className="w-full rounded-lg border border-brand-line bg-white px-4 py-2 font-semibold"
          >
            <option value="ufo">UFO (Standard Test)</option>
            <option value="squares">Color Squares</option>
            <option value="text">Scrolling Text</option>
          </select>
        </div>
        <div>
          <label htmlFor="rt-speed" className="block text-sm font-semibold mb-2">Speed:</label>
          <select
            id="rt-speed"
            value={speed}
            onChange={(e) => setSpeed(e.target.value as TestSpeed)}
            className="w-full rounded-lg border border-brand-line bg-white px-4 py-2 font-semibold"
          >
            <option value="slow">Slow (Easier to see)</option>
            <option value="medium">Medium (Recommended)</option>
            <option value="fast">Fast (Gaming Speed)</option>
            <option value="veryfast">Very Fast (Competitive)</option>
          </select>
        </div>
      </div>
      <p className="mt-4 text-sm text-brand-muted">Track the object with your eyes and change Overdrive in your monitor’s menu.</p>
    </ToolPage>
  )
}
