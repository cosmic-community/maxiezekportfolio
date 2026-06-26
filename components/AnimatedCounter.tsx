'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

interface AnimatedCounterProps {
  value: string
  suffix?: string
}

export default function AnimatedCounter({ value, suffix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  const numericValue = parseInt(value.replace(/\D/g, ''), 10) || 0
  const hasNumber = numericValue > 0

  useEffect(() => {
    if (!isInView || !hasNumber) return
    let start = 0
    const duration = 1500
    const startTime = performance.now()

    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * numericValue))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [isInView, numericValue, hasNumber])

  return (
    <span ref={ref}>
      {hasNumber ? count : value}
      {suffix}
    </span>
  )
}