'use client'

import { useEffect, useRef } from 'react'

/**
 * Slow, smoky light-lines drifting behind everything.
 * A lightweight canvas stand-in for a looping video texture.
 */
export function Background() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let raf = 0
    let last = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    const lines = Array.from({ length: 9 }, (_, i) => ({
      base: (i + 0.5) / 9,
      amp: 60 + Math.random() * 110,
      f1: 0.0016 + Math.random() * 0.0018,
      f2: 0.004 + Math.random() * 0.004,
      s1: 0.12 + Math.random() * 0.18,
      s2: 0.2 + Math.random() * 0.25,
      p: Math.random() * Math.PI * 2,
      width: 0.8 + Math.random() * 1.6,
    }))

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time: number) => {
      const t = time / 1000
      const light = document.documentElement.classList.contains('light')
      ctx.clearRect(0, 0, w, h)
      ctx.lineCap = 'round'
      ctx.shadowColor = light ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.9)'
      ctx.shadowBlur = 14
      for (const l of lines) {
        ctx.beginPath()
        for (let x = -60; x <= w + 60; x += 14) {
          const y =
            l.base * h +
            Math.sin(x * l.f1 + t * l.s1 + l.p) * l.amp +
            Math.sin(x * l.f2 - t * l.s2 + l.p * 2) * (l.amp * 0.35) +
            Math.sin(t * 0.1 + l.p) * 40
          if (x === -60) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = light ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.75)'
        ctx.lineWidth = l.width
        ctx.stroke()
      }
    }

    const loop = (time: number) => {
      raf = requestAnimationFrame(loop)
      if (time - last < 33) return // ~30fps is plenty for slow smoke
      last = time
      draw(time)
    }

    resize()
    window.addEventListener('resize', resize)
    if (reduce) draw(0)
    else raf = requestAnimationFrame(loop)

    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduce) raf = requestAnimationFrame(loop)
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      <canvas ref={ref} className="h-full w-full opacity-[0.16] blur-[1.5px] light:opacity-[0.08]" />
    </div>
  )
}
