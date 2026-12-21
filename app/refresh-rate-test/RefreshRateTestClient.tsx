'use client'

import { useState, useEffect, useRef } from 'react'
import ToolPage, { primary } from '../../components/ToolPage'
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

  const getStatusMessage = (hz: number) => {
    if (hz === 0) return 'Waiting for test to start...'
    if (hz >= 360) return '360Hz+ Elite Esports'
    if (hz >= 240) return '240Hz Pro Competitive'
    if (hz >= 165) return '165Hz Premium Gaming'
    if (hz >= 144) return '144Hz Competitive Gaming'
    if (hz >= 120) return '120Hz Console/High Refresh'
    if (hz >= 75) return '75Hz Entry Gaming'
    if (hz === 60) return '60Hz Standard'
    return `${hz}Hz Detected`
  }

  return (
    <ToolPage
      href="/refresh-rate-test"
      title="Refresh Rate Test"
      accent="Refresh Rate"
      lead="Estimate the refresh rate your browser is running at and see if a 144Hz, 240Hz or 360Hz display is stuck at 60Hz."
      limits={[
        'It measures how often your browser draws, not the panel’s specification.',
        'Variable refresh, battery saver, background load or browser limits can lower the reading.',
        'It cannot tell whether the cable, port, graphics setting or monitor is the cause.',
        'It does not measure response time or input lag.',
      ]}
      sections={sections}
      faqs={faqs}
      cta={{ heading: 'Test Your Refresh Rate Now', text: 'A few seconds shows whether your browser is drawing at 60Hz or higher.', label: 'Run Refresh Rate Test', onClick: () => { window.scrollTo({ top: 0, behavior: 'smooth' }); setIsTesting(true) } }}
      relatedHeading="Related Display Testing Tools"
      related={[
        ['/response-time-test', 'Look for motion blur and ghosting with moving shapes.'],
        ['/monitor-test', 'Eight visual tests: pixels, colors, uniformity, text sharpness, backlight bleed.'],
        ['/screen-resolution', 'See your resolution and calculate pixel density.'],
      ]}
    >
      <div className="rounded-2xl bg-brand-bg p-6 text-center">
        <div className="text-7xl font-bold">
          {isTesting ? refreshRate : '?'}<span className="text-4xl">Hz</span>
        </div>
        <div className="text-xl font-semibold text-brand-muted">{getStatusMessage(refreshRate)}</div>
        {isTesting && (
          <div className="mt-4 space-y-1 text-brand-muted">
            <div>FPS: <span className="font-bold">{fps.toFixed(1)}</span></div>
            <div>Frames measured: <span className="font-bold">{frameCount}</span></div>
            <div>Test duration: <span className="font-bold">{testDuration}s</span></div>
          </div>
        )}
        <button type="button" onClick={() => setIsTesting(!isTesting)} className={`mt-5 ${primary}`}>
          {isTesting ? 'Stop Test' : 'Start Test'}
        </button>
        {refreshRate === 60 && isTesting && testDuration > 5 && (
          <p className="mt-5 border-t border-brand-line pt-4 text-sm text-brand-muted">
            Reading 60Hz. This is normal for a 60Hz display. If yours supports a higher rate, check your display settings and cable.
          </p>
        )}
      </div>
      <p className="mt-4 text-sm text-brand-muted">Keep this tab active and run for a few seconds to let it settle.</p>
    </ToolPage>
  )
}
