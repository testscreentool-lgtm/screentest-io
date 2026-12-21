'use client'

import { useState, useEffect, useRef } from 'react'
import Article from '../../components/Article'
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
    <>
      {/* Schema Markup */}
      <article className="max-w-4xl mx-auto px-4 py-12">
        
        {/* Tool Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-purple-600 to-pink-700 text-white rounded-xl p-8 shadow-xl">
            <h1 className="text-4xl font-bold mb-4">Response Time Test</h1>
            <p className="text-xl mb-6">
              Moving shapes to help you see ghosting and motion blur and compare overdrive settings. A visual check, not a millisecond measurement.
            </p>

            <div className="flex gap-4 mb-6">
              {!isRunning ? (
                <button
                  onClick={startTest}
                  className="bg-white text-purple-600 font-bold px-8 py-4 rounded-lg text-lg hover:bg-gray-100 transition-colors flex-1"
                >
                  ▶ Start UFO Test
                </button>
              ) : (
                <button
                  onClick={() => setIsRunning(false)}
                  className="bg-red-600 text-white font-bold px-8 py-4 rounded-lg text-lg hover:bg-red-700 transition-colors flex-1"
                >
                  ⏹ Stop Test
                </button>
              )}
            </div>

            {/* Test Canvas */}
            <div className="bg-gray-900 rounded-lg p-4 mb-6">
              <canvas
                role="img"
                aria-label="Moving test pattern for spotting ghosting"
                ref={canvasRef}
                width={800}
                height={200}
                className="w-full border-2 border-gray-700"
              />
              
              {showInstructions && !isRunning && (
                <div className="text-center py-8 text-gray-400">
                  <p className="text-lg mb-2">👁️ Track the moving object with your eyes</p>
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
                  className="w-full px-4 py-2 rounded bg-white text-gray-900 font-semibold"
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
                  className="w-full px-4 py-2 rounded bg-white text-gray-900 font-semibold"
                >
                  <option value="slow">Slow (Easier to see)</option>
                  <option value="medium">Medium (Recommended)</option>
                  <option value="fast">Fast (Gaming Speed)</option>
                  <option value="veryfast">Very Fast (Competitive)</option>
                </select>
              </div>
            </div>

            <p className="text-sm opacity-90 mt-4">
              Fullscreen recommended • Track with eyes, don't stare • Adjust Overdrive in monitor OSD
            </p>
          </div>
        </section>

        <Article sections={sections} faqs={faqs} />

        {/* CTA Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-4">Test Your Response Time Now</h2>
            <p className="text-lg mb-6">
              Watch the moving shape for trails and compare your overdrive settings.
            </p>
            <button 
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' })
                setTimeout(() => startTest(), 500)
              }}
              className="bg-white text-purple-600 font-bold px-8 py-4 rounded-lg text-lg hover:bg-gray-100 transition-colors"
            >
              Run UFO Test →
            </button>
            <p className="mt-4 text-sm opacity-90">
              Visual check • Free • Overdrive tips
            </p>
          </div>
        </section>

        {/* Related Tools */}
        <section>
          <h2 className="text-3xl font-bold mb-6">Related Gaming Monitor Tests</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Refresh Rate Test</h3>
              <p className="text-gray-600 mb-4">
                Estimate your refresh rate and check for a 60Hz setting.
              </p>
              <a href="/refresh-rate-test" className="text-purple-600 hover:text-purple-800 font-medium">
                Test Refresh Rate →
              </a>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Monitor Test</h3>
              <p className="text-gray-600 mb-4">
                Eight visual tests: pixels, colors, uniformity, backlight bleed.
              </p>
              <a href="/monitor-test" className="text-purple-600 hover:text-purple-800 font-medium">
                Full Monitor Test →
              </a>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Black Screen Test</h3>
              <p className="text-gray-600 mb-4">
                Detect backlight bleed, IPS glow, and OLED black level quality. Dark room test.
              </p>
              <a href="/black-screen-test" className="text-purple-600 hover:text-purple-800 font-medium">
                Test Black Level →
              </a>
            </div>
          </div>
        </section>

      </article>
    </>
  )
}
