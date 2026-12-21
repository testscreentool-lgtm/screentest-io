'use client'

import { useState, useEffect, useRef } from 'react'
import Article from '../../components/Article'
import { sections, faqs } from './content'

export default function RefreshRateTestClient() {
  const [refreshRate, setRefreshRate] = useState<number>(0)
  const [fps, setFps] = useState<number>(0)
  const [frameCount, setFrameCount] = useState<number>(0)
  const [isTesting, setIsTesting] = useState(false)
  const [testDuration, setTestDuration] = useState(0)
  const frameTimesRef = useRef<number[]>([])
  const lastFrameTimeRef = useRef<number>(0)
  const animationIdRef = useRef<number>(0)

  useEffect(() => {
    if (isTesting) {
      startTest()
    } else {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current)
      }
    }
    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current)
      }
    }
  }, [isTesting])

  const startTest = () => {
    frameTimesRef.current = []
    lastFrameTimeRef.current = performance.now()
    setFrameCount(0)
    setTestDuration(0)
    
    const testStartTime = performance.now()
    
    const measureFrame = (currentTime: number) => {
      if (!lastFrameTimeRef.current) {
        lastFrameTimeRef.current = currentTime
        animationIdRef.current = requestAnimationFrame(measureFrame)
        return
      }

      const deltaTime = currentTime - lastFrameTimeRef.current
      lastFrameTimeRef.current = currentTime

      if (deltaTime > 0) {
        frameTimesRef.current.push(deltaTime)
        if (frameTimesRef.current.length > 60) {
          frameTimesRef.current.shift()
        }
      }

      const elapsed = (currentTime - testStartTime) / 1000
      setTestDuration(Math.floor(elapsed))

      // Calculate average frame time
      if (frameTimesRef.current.length > 10) {
        const avgFrameTime = frameTimesRef.current.reduce((a, b) => a + b, 0) / frameTimesRef.current.length
        const calculatedFps = 1000 / avgFrameTime
        const roundedHz = Math.round(calculatedFps)
        
        setFps(Math.round(calculatedFps * 10) / 10)
        setRefreshRate(roundedHz)
        setFrameCount(prev => prev + 1)
      }

      animationIdRef.current = requestAnimationFrame(measureFrame)
    }

    animationIdRef.current = requestAnimationFrame(measureFrame)
  }

  const getStatusColor = (hz: number) => {
    if (hz >= 360) return 'text-purple-600'
    if (hz >= 240) return 'text-blue-600'
    if (hz >= 144) return 'text-green-700'
    if (hz >= 120) return 'text-yellow-600'
    if (hz >= 75) return 'text-orange-600'
    return 'text-red-600'
  }

  const getStatusMessage = (hz: number) => {
    if (hz === 0) return 'Waiting for test to start...'
    if (hz >= 360) return '360Hz+ Elite Esports'
    if (hz >= 240) return '240Hz Pro Competitive'
    if (hz >= 165) return '165Hz Premium Gaming'
    if (hz >= 144) return '144Hz Competitive Gaming'
    if (hz >= 120) return '120Hz Console/High Refresh'
    if (hz >= 75) return '75Hz Entry Gaming'
    if (hz === 60) return '60Hz Standard - May Need Configuration'
    return `${hz}Hz Detected`
  }

  return (
    <>
      {/* Main Content */}
      <article className="max-w-4xl mx-auto px-4 py-12">
        
        {/* Tool Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-green-600 to-teal-700 text-white rounded-xl p-8 shadow-xl">
            <h1 className="text-4xl font-bold mb-4">Refresh Rate Test</h1>
            <p className="text-xl mb-6">
              Estimate the refresh rate your browser is running at and see if a 144Hz, 240Hz or 360Hz display is stuck at 60Hz.
            </p>

            {/* Test Display */}
            <div className="bg-white rounded-lg p-8 mb-6">
              <div className="text-center mb-6">
                <div className={`text-7xl font-bold mb-2 ${getStatusColor(refreshRate)}`}>
                  {isTesting ? refreshRate : '?'}
                  <span className="text-4xl">Hz</span>
                </div>
                <div className="text-gray-600 text-xl font-semibold">
                  {getStatusMessage(refreshRate)}
                </div>
                {isTesting && (
                  <div className="mt-4 space-y-2">
                    <div className="text-gray-600">
                      FPS: <span className="font-bold">{fps.toFixed(1)}</span>
                    </div>
                    <div className="text-gray-600">
                      Frames Measured: <span className="font-bold">{frameCount}</span>
                    </div>
                    <div className="text-gray-600">
                      Test Duration: <span className="font-bold">{testDuration}s</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-center gap-4">
                {!isTesting ? (
                  <button
                    onClick={() => setIsTesting(true)}
                    className="bg-green-700 text-white font-bold px-8 py-4 rounded-lg text-lg hover:bg-green-800 transition-colors shadow-lg"
                  >
                    ▶ Start Test
                  </button>
                ) : (
                  <button
                    onClick={() => setIsTesting(false)}
                    className="bg-red-600 text-white font-bold px-8 py-4 rounded-lg text-lg hover:bg-red-700 transition-colors shadow-lg"
                  >
                    ⏹ Stop Test
                  </button>
                )}
              </div>

              {refreshRate === 60 && isTesting && testDuration > 5 && (
                <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-500 p-4">
                  <p className="text-gray-800 font-semibold mb-2">
                    ⚠️ Stuck at 60Hz? See troubleshooting guide below
                  </p>
                  <p className="text-sm text-gray-600">
                    If your monitor supports more than 60Hz, check your display settings and cable
                  </p>
                </div>
              )}
            </div>

            <p className="text-sm opacity-90">
              Keep browser tab active • Run for a few seconds to let it settle • Works on all devices
            </p>
          </div>
        </section>

        <Article sections={sections} faqs={faqs} />

        {/* CTA Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-green-600 to-blue-700 text-white rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-4">Test Your Refresh Rate Now</h2>
            <p className="text-lg mb-6">
              A few seconds shows whether your browser is drawing at 60Hz or higher.
            </p>
            <button 
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' })
                setTimeout(() => setIsTesting(true), 500)
              }}
              className="bg-white text-green-700 font-bold px-8 py-4 rounded-lg text-lg hover:bg-gray-100 transition-colors"
            >
              Run Refresh Rate Test →
            </button>
            <p className="mt-4 text-sm opacity-90">
              Live browser estimate • Works on all devices • Troubleshooting included
            </p>
          </div>
        </section>

        {/* Related Tools */}
        <section>
          <h2 className="text-3xl font-bold mb-6">Related Display Testing Tools</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Monitor Test</h3>
              <p className="text-gray-600 mb-4">
                Eight visual tests: pixels, colors, uniformity, text sharpness, backlight bleed.
              </p>
              <a href="/monitor-test" className="text-green-700 hover:text-green-800 font-medium">
                Full Monitor Test →
              </a>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Response Time Test</h3>
              <p className="text-gray-600 mb-4">
                Look for motion blur and ghosting with moving shapes.
              </p>
              <a href="/response-time-test" className="text-green-700 hover:text-green-800 font-medium">
                Test Response Time →
              </a>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Dead Pixel Test</h3>
              <p className="text-gray-600 mb-4">
                Find dead and stuck pixels with solid colors.
              </p>
              <a href="/dead-pixel-test" className="text-green-700 hover:text-green-800 font-medium">
                Check Dead Pixels →
              </a>
            </div>
          </div>
        </section>

      </article>
    </>
  )
}
