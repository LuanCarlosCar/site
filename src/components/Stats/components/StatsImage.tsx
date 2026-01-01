'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import DecorativeFrame from './DecorativeFrame'

export default function StatsImage() {
  return (
    <motion.div
      className="relative order-2 lg:order-1"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
    >
      <div className="relative max-w-2xl mx-auto lg:mx-0">
        {/* Molduras decorativas */}
        <DecorativeFrame position="top" />
        <DecorativeFrame position="bottom" />

        {/* Imagem principal */}
        <div className="relative z-10">
          <Image
            src="/img/slide/22.png"
            alt="Engenheira utilizando tablet em canteiro de obras"
            width={600}
            height={400}
            className="w-full h-auto"
            priority
          />
        </div>
      </div>
    </motion.div>
  )
}
