'use client'

import { useState } from 'react'
import ToolPage, { primary } from '../../components/ToolPage'
import { sections, faqs } from './content'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'

type TestMode = 'menu' | 'black' | 'white' | 'red' | 'green' | 'blue' | 'gradient' | 'text' | 'grid'

export default function MonitorTestClient() {
  const [testMode, setTestMode] = useState<TestMode>('menu')
  const [isFullscreen, setIsFullscreen] = useState(false)
  useFullscreenOverlay(isFullscreen, () => {
    setIsFullscreen(false)
    setTestMode('menu')
  })

  const startTest = (mode: TestMode) => {
    setTestMode(mode)
    setIsFullscreen(true)
  }

  const exitTest = () => {
    setIsFullscreen(false)
    setTestMode('menu')
  }

  const nextTest = () => {
    const testOrder: TestMode[] = ['black', 'white', 'red', 'green', 'blue', 'gradient', 'text', 'grid']
    const currentIndex = testOrder.indexOf(testMode)
    if (currentIndex < testOrder.length - 1) {
      setTestMode(testOrder[currentIndex + 1])
    } else {
      exitTest()
    }
  }

  const renderTestScreen = () => {
    const baseClasses = "fixed inset-0 z-50 flex items-center justify-center"
    
    switch (testMode) {
      case 'black':
        return (
          <div className={`${baseClasses} bg-black`}>
            <TestInstructions 
              title="Black Screen Test"
              description="Check for bright stuck pixels and backlight bleed"
              onNext={nextTest}
              onExit={exitTest}
            />
          </div>
        )
      case 'white':
        return (
          <div className={`${baseClasses} bg-white`}>
            <TestInstructions 
              title="White Screen Test"
              description="Check for dead pixels (black dots) and uniformity"
              onNext={nextTest}
              onExit={exitTest}
              dark
            />
          </div>
        )
      case 'red':
        return (
          <div className={`${baseClasses}`} style={{backgroundColor: '#FF0000'}}>
            <TestInstructions 
              title="Red Screen Test"
              description="Check for cyan/blue-green stuck pixels"
              onNext={nextTest}
              onExit={exitTest}
            />
          </div>
        )
      case 'green':
        return (
          <div className={`${baseClasses}`} style={{backgroundColor: '#00FF00'}}>
            <TestInstructions 
              title="Green Screen Test"
              description="Check for magenta/pink stuck pixels"
              onNext={nextTest}
              onExit={exitTest}
              dark
            />
          </div>
        )
      case 'blue':
        return (
          <div className={`${baseClasses}`} style={{backgroundColor: '#0000FF'}}>
            <TestInstructions 
              title="Blue Screen Test"
              description="Check for yellow/orange stuck pixels"
              onNext={nextTest}
              onExit={exitTest}
            />
          </div>
        )
      case 'gradient':
        return (
          <div className={`${baseClasses}`} style={{
            background: 'linear-gradient(to right, #000000, #ffffff)'
          }}>
            <TestInstructions 
              title="Gradient Test"
              description="Check for banding and smooth color transitions"
              onNext={nextTest}
              onExit={exitTest}
            />
          </div>
        )
      case 'text':
        return (
          <div className={`${baseClasses} bg-white flex-col`}>
            <div className="text-black text-center p-8 max-w-4xl">
              <p className="text-4xl font-bold mb-4">Text Sharpness Test</p>
              <p className="text-2xl mb-4">The quick brown fox jumps over the lazy dog</p>
              <p className="text-lg mb-4">0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz</p>
              <p className="text-sm">Small text should be crisp and readable without shadows or blur</p>
            </div>
            <TestInstructions 
              title="Text Sharpness"
              description="Text should be sharp, no shadows or color fringing"
              onNext={nextTest}
              onExit={exitTest}
              dark
            />
          </div>
        )
      case 'grid':
        return (
          <div className={`${baseClasses} bg-white`}>
            <div className="absolute inset-0" style={{
              backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }} />
            <TestInstructions 
              title="Grid Test"
              description="Lines should be straight and evenly spaced"
              onNext={nextTest}
              onExit={exitTest}
              dark
            />
          </div>
        )
      default:
        return null
    }
  }

  return (
    <>
      {isFullscreen && renderTestScreen()}

      <ToolPage
        href="/monitor-test"
        title="Comprehensive Monitor Test"
        accent="Monitor Test"
        lead="Eight full-screen patterns to check by eye for pixel faults, uniformity, banding, text sharpness and backlight bleed."
        limits={[
          'It does not measure brightness, color accuracy, contrast ratio or response time.',
          'Passing every pattern does not certify that a monitor is free of faults.',
          'Faults that appear only when warm, with another cable or with another input may not show.',
          'It cannot tell you whether a fault is covered by warranty.',
        ]}
        sections={sections}
        faqs={faqs}
        cta={{ heading: 'Test Your Monitor Now', text: 'Eight visual tests, free. Check a new screen while you can still return it.', label: 'Run Full Test Suite', onClick: () => startTest('black') }}
        relatedHeading="Related Display Testing Tools"
        related={[
          ['/dead-pixel-test', 'A quick check for dead and stuck pixels with solid colors.'],
          ['/black-screen', 'Backlight bleed, IPS glow and black level by eye in a dark room.'],
          ['/refresh-rate-test', 'Estimate the refresh rate your browser is running at.'],
        ]}
      >
        <button type="button" onClick={() => startTest('black')} className={primary}>Run Full Test Suite</button>
        <p className="mt-4 text-sm text-brand-muted">8 visual tests, no download. Press Esc to exit.</p>
      </ToolPage>
    </>
  )
}

// Helper component for test instructions
function TestInstructions({ title, description, onNext, onExit, dark = false }: {
  title: string
  description: string
  onNext: () => void
  onExit: () => void
  dark?: boolean
}) {
  const textColor = dark ? 'text-gray-900' : 'text-white'
  const bgColor = dark ? 'bg-white' : 'bg-black'
  const buttonBg = dark ? 'bg-gray-900' : 'bg-white'
  const buttonText = dark ? 'text-white' : 'text-black'
  
  return (
    <div className={`absolute bottom-8 w-max max-w-[92vw] left-1/2 transform -translate-x-1/2 ${bgColor} bg-opacity-90 px-8 py-4 rounded-lg max-w-2xl`}>
      <h3 className={`text-xl font-bold mb-2 ${textColor}`}>{title}</h3>
      <p className={`${textColor} mb-4`}>{description}</p>
      <div className="flex justify-center gap-4">
        <button
          onClick={onNext}
          className={`${buttonBg} ${buttonText} px-6 py-2 rounded font-semibold hover:opacity-90 transition-opacity`}
        >
          Next Test →
        </button>
        <button
          onClick={onExit}
          className="bg-red-600 text-white px-6 py-2 rounded font-semibold hover:bg-red-700 transition-colors"
        >
          Exit
        </button>
      </div>
      <p className={`text-sm ${textColor} mt-2 opacity-75`}>Press ESC to exit anytime</p>
    </div>
  )
}
