'use client'

import { motion } from 'framer-motion'

interface DecorativeFrameProps {
  position: 'top' | 'bottom'
}

export default function DecorativeFrame({ position }: DecorativeFrameProps) {
  const isTop = position === 'top'

  return (
    <motion.div
      className={`absolute w-96 h-24 bg-[#53C3BD] -z-10 ${
        isTop ? '-top-8 -left-8' : '-bottom-8 -right-8'
      }`}
      style={{
        clipPath: isTop
          ? 'polygon(0 0, 100% 0, 80% 100%, 0 100%)'
          : 'polygon(20% 0, 100% 0, 100% 100%, 0 100%)'
      }}
      initial={{ opacity: 0, x: isTop ? -100 : 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: isTop ? 0.2 : 0.4 }}
    />
  )
}
