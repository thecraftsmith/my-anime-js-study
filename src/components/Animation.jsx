import { useEffect, useRef } from 'react'
import { animate, stagger, createScope } from 'animejs'

function Animation() {
  const rootRef = useRef(null)
  const scopeRef = useRef(null)

  useEffect(() => {
    scopeRef.current = createScope({ root: rootRef.current }).add(() => {
      // Create staggered up and down animation for circles
      animate('.circle', {
        translateY: [
          { to: -50, duration: 800 },
          { to: 50, duration: 800 },
          { to: 0, duration: 800 }
        ],
        delay: stagger(200), // 200ms delay between each circle
        loop: true,
        easing: 'inOutSine'
      })

      // Add rotation animation
      animate('.circle', {
        rotate: 360,
        duration: 3000,
        loop: true,
        easing: 'linear',
        delay: stagger(100)
      })

      // Add scale animation
      animate('.circle', {
        scale: [
          { to: 1, duration: 600 },
          { to: 1.3, duration: 600 },
          { to: 1, duration: 600 }
        ],
        delay: stagger(150),
        loop: true,
        easing: 'inOutQuad'
      })
    })

    // Cleanup function to properly remove all animations
    return () => scopeRef.current.revert()
  }, [])

  return (
    <div ref={rootRef} className="min-h-screen bg-gray-50">
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h2 className="text-gray-800 text-2xl font-semibold mb-12">Animation Demo</h2>
          
          <div className="flex items-center justify-center gap-8 mb-8">
            <div className="circle w-12 h-12 bg-gray-400 rounded-full shadow-md" />
            <div className="circle w-12 h-12 bg-gray-500 rounded-full shadow-md" />
            <div className="circle w-12 h-12 bg-gray-600 rounded-full shadow-md" />
          </div>
          
          <p className="text-gray-600 text-sm">Simple animation with anime.js</p>
        </div>
      </div>
    </div>
  )
}

export default Animation