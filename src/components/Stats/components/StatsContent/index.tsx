'use client'

import { motion } from 'framer-motion'
import AnimatedCounter from '../AnimatedCounter'

interface Stat {
  value: number
  label: string
  suffix?: string
}

interface StatsContentProps {
  title: string
  description: string
  stats: Stat[]
}

export default function StatsContent({ title, description, stats }: StatsContentProps) {
  return (
    <motion.div
      className="space-y-8 order-2 lg:order-2"
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
    >
      {/* Título */}
      <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900 leading-tight">
        {title}
      </h2>

      {/* Descrição */}
      <p className="text-base lg:text-lg text-gray-600 leading-relaxed">
        {description}
      </p>

      {/* Stats Animados */}
      <motion.div
        className="grid grid-cols-2 gap-8 lg:gap-12 pt-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {stats.map((stat, index) => (
          <AnimatedCounter
            key={index}
            value={stat.value}
            label={stat.label}
            suffix={stat.suffix}
          />
        ))}
      </motion.div>
    </motion.div>
  )
}
