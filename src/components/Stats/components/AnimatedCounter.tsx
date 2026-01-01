'use client'

import { useEffect, useRef } from 'react'
import { useInView, useMotionValue, useSpring } from 'framer-motion'

interface AnimatedCounterProps {
  value: number
  label: string
  suffix?: string
}

export default function AnimatedCounter({ value, label, suffix = '+' }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 100,
    restDelta: 0.001
  })
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [motionValue, isInView, value])

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = suffix + Intl.NumberFormat('pt-BR').format(
          Math.floor(latest)
        )
      }
    })

    return () => unsubscribe()
  }, [springValue, suffix])

  return (
    <div className="text-center">
      <div
        ref={ref}
        className="text-4xl lg:text-5xl xl:text-6xl font-bold text-[#53C3BD] mb-2"
      >
        {suffix}0
      </div>
      <p className="text-sm lg:text-base text-gray-500 font-medium">
        {label}
      </p>
    </div>
  )
}
