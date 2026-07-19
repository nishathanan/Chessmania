import { useEffect, useRef } from 'react'

function ChessBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId
    let t = 0

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    })

    function animate() {
      t += 0.003

      const gradient = ctx.createRadialGradient(
        canvas.width * (0.5 + Math.sin(t) * 0.3),
        canvas.height * (0.5 + Math.cos(t * 0.7) * 0.3),
        0,
        canvas.width * 0.5,
        canvas.height * 0.5,
        canvas.width * 0.8
      )

      gradient.addColorStop(0, `rgba(45, 20, 80, 0.9)`)
      gradient.addColorStop(0.4, `rgba(10, 10, 40, 0.95)`)
      gradient.addColorStop(1, `rgba(2, 0, 16, 1)`)

      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const gradient2 = ctx.createRadialGradient(
        canvas.width * (0.3 + Math.cos(t * 0.5) * 0.2),
        canvas.height * (0.7 + Math.sin(t * 0.8) * 0.2),
        0,
        canvas.width * 0.3,
        canvas.height * 0.7,
        canvas.width * 0.5
      )

      gradient2.addColorStop(0, `rgba(0, 80, 100, 0.3)`)
      gradient2.addColorStop(1, `transparent`)

      ctx.fillStyle = gradient2
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      animationId = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}

export default ChessBackground