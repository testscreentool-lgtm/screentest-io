'use client'

import { useState, useEffect } from 'react'
import Article from '../../components/Article'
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

  // ESC key to exit
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        exitTest()
      }
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [isFullscreen])

  // Prevent body scroll in fullscreen
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [isFullscreen])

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
              <h1 className="text-4xl font-bold mb-4">Text Sharpness Test</h1>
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
      {/* Fullscreen Test Mode */}
      {isFullscreen && renderTestScreen()}

      {/* Main Content */}
      <article className="max-w-4xl mx-auto px-4 py-12">
        
        {/* Tool Launch Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-xl p-8 shadow-xl">
            <h1 className="text-4xl font-bold mb-4">Comprehensive Monitor Test</h1>
            <p className="text-xl mb-6">
              Eight full-screen patterns to check by eye for pixel faults, uniformity, banding, text sharpness and backlight bleed.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <button
                onClick={() => startTest('black')}
                className="bg-white text-blue-600 font-bold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
              >
                🎯 Run Full Test Suite
              </button>
              <button
                onClick={() => startTest('black')}
                className="bg-blue-700 text-white font-bold px-6 py-3 rounded-lg hover:bg-blue-400 transition-colors"
              >
                ⚡ Quick Dead Pixel Check
              </button>
            </div>
            
            <p className="text-sm opacity-90">
              8 visual tests • Works on all displays • No download • ESC to exit
            </p>
          </div>
        </section>

        <Article sections={sections} faqs={faqs} />

        {/* CTA Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-4">Test Your Monitor Now</h2>
            <p className="text-lg mb-6">
              Eight visual tests, completely free. Check a new screen while you can still return it.
            </p>
            <button 
              onClick={() => startTest('black')}
              className="bg-white text-blue-600 font-bold px-8 py-4 rounded-lg text-lg hover:bg-gray-100 transition-colors"
            >
              Run Full Test Suite →
            </button>
            <p className="mt-4 text-sm opacity-90">
              Dead pixels • Backlight bleed • Color tint • Text sharpness • All devices
            </p>
          </div>
        </section>

        {/* Related Tools */}
        <section>
          <h2 className="text-3xl font-bold mb-6">Related Display Testing Tools</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Dead Pixel Test</h3>
              <p className="text-gray-600 mb-4">
                Solid color backgrounds for finding dead and stuck pixels.
              </p>
              <a href="/dead-pixel-test" className="text-blue-600 hover:text-blue-800 font-medium">
                Dead Pixel Test →
              </a>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Black Screen Test</h3>
              <p className="text-gray-600 mb-4">
                Backlight bleed, IPS glow, and OLED black level testing in dark room conditions.
              </p>
              <a href="/black-screen-test" className="text-blue-600 hover:text-blue-800 font-medium">
                Black Screen Test →
              </a>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Refresh Rate Test</h3>
              <p className="text-gray-600 mb-4">
                Estimate the refresh rate your browser is running at.
              </p>
              <a href="/refresh-rate-test" className="text-blue-600 hover:text-blue-800 font-medium">
                Refresh Rate Test →
              </a>
            </div>
          </div>
        </section>

      </article>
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
    <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 ${bgColor} bg-opacity-90 px-8 py-4 rounded-lg max-w-2xl`}>
      <h3 className={`text-xl font-bold mb-2 ${textColor}`}>{title}</h3>
      <p className={`${textColor} mb-4`}>{description}</p>
      <div className="flex gap-4">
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
