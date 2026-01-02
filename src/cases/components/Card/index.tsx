'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface CaseCardProps {
  caseStudy: {
    id: number
    slug: string
    company: string
    thumbnail: string
    title: string
    excerpt: string
  }
  index?: number
}

export default function CaseCard({ caseStudy, index = 0 }: CaseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link
        href={`/cases/${caseStudy.id}`}
        className="group block bg-white rounded-2xl overflow-hidden shadow-lg
                 hover:shadow-2xl transition-all duration-300"
      >
        {/* Imagem do Card */}
        <div className="relative aspect-[16/10] bg-[#53C3BD] overflow-hidden">
          <Image
            src={caseStudy.thumbnail}
            alt={caseStudy.company}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Conteúdo do Card */}
        <div className="p-5 lg:p-6 space-y-3">
          {/* Título */}
          <h3 className="text-sm lg:text-base font-bold text-gray-900
                       group-hover:text-[#53C3BD] transition-colors
                       line-clamp-2 leading-snug">
            {caseStudy.title}
          </h3>

          {/* Excerpt */}
          <p className="text-xs lg:text-sm text-gray-600 leading-relaxed line-clamp-3">
            {caseStudy.excerpt}
          </p>

          {/* Link "Leia Mais" */}
          <div className="flex items-center gap-2 text-[#53C3BD] font-semibold text-xs lg:text-sm
                        group-hover:gap-3 transition-all">
            <span>LEIA MAIS</span>
            <ArrowRight className="w-3 h-3 lg:w-4 lg:h-4" />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
