'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/src/components/Header'
import Footer from '@/src/components/Footer'
import { cases } from '@/src/data/cases'
import { Calendar, ArrowRight } from 'lucide-react'
import { use } from 'react'

export default function CaseAbout({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  // Usar o hook use() para unwrap a Promise em Client Component
  const { id } = use(params)

  // Buscar o case atual pelo ID
  const currentCase = cases.find(c => c.id === parseInt(id))

  // Verificar se existe
  if (!currentCase) {
    notFound()
  }

  // Outros cases para sidebar (TODOS os cases exceto o atual)
  const otherCases = cases.filter(c => c.id !== currentCase.id)

  return (
    <>
      <Header />

      <main className="min-h-screen">
        {/* HERO SECTION */}
        <motion.section
          className="relative bg-gradient-to-b from-[#B8E6E3] to-white py-12 "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* Thumbnail - Coluna Esquerda */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl bg-[#53C3BD]">
                  <Image
                    src={currentCase.thumbnail}
                    alt={currentCase.company}
                    fill
                    className="object-contain p-8"
                    priority
                  />
                </div>
              </motion.div>

              {/* Título e Data - Coluna Direita */}
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                {/* Data */}
                <div className="flex items-center gap-2 text-gray-500">
                  <Calendar className="w-5 h-5" />
                  <span className="text-sm lg:text-base">{currentCase.date}</span>
                </div>

                {/* Título */}
                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight">
                  {currentCase.title}
                </h1>


              </motion.div>

            </div>
          </div>
        </motion.section>

        {/* CONTENT + SIDEBAR SECTION */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-[1fr,350px] gap-12 lg:gap-16">

              {/* CONTEÚDO PRINCIPAL */}
              <motion.article
                className="prose prose-lg max-w-none
                         prose-headings:text-gray-900 prose-headings:font-bold prose-headings:mb-4
                         prose-h3:text-2xl prose-h3:mt-8
                         prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4
                         prose-strong:text-gray-900 prose-strong:font-semibold
                         prose-ul:list-disc prose-ul:pl-6 prose-ul:my-4
                         prose-li:text-gray-700 prose-li:mb-2
                         prose-blockquote:border-l-4 prose-blockquote:border-[#53C3BD]
                         prose-blockquote:bg-gray-50 prose-blockquote:py-4 prose-blockquote:px-6
                         prose-blockquote:rounded-r-lg prose-blockquote:italic
                         prose-blockquote:text-gray-600 prose-blockquote:my-6"
                dangerouslySetInnerHTML={{ __html: currentCase.content }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              />

              {/* SIDEBAR - Veja outros Cases */}
              <aside className="lg:sticky lg:top-6 lg:self-start">
                <motion.h3
                  className="text-xl lg:text-2xl font-bold text-gray-900 mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  Veja outros Cases
                </motion.h3>

                {/* Container scrollable */}
                <div className="space-y-4 max-h-[600px] lg:max-h-[calc(100vh-200px)] overflow-y-auto pr-2 pb-4
                              scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent
                              hover:scrollbar-thumb-gray-400">
                  {otherCases.map((otherCase, index) => (
                    <motion.div
                      key={otherCase.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                      className="max-w-[280px]"
                    >
                      <Link
                        href={`/cases/${otherCase.id}`}
                        className="block bg-white rounded-2xl overflow-hidden shadow-lg
                                 hover:shadow-2xl transition-all duration-300 group"
                      >
                        {/* Thumbnail */}
                        <div className="relative aspect-[16/10] bg-[#53C3BD] overflow-hidden">
                          <Image
                            src={otherCase.thumbnail}
                            alt={otherCase.company}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>

                        {/* Conteúdo do Card */}
                        <div className="p-4 lg:p-5 space-y-2">
                          {/* Título */}
                          <h4 className="text-xs lg:text-sm font-bold text-gray-900 line-clamp-2 leading-snug
                                       group-hover:text-[#53C3BD] transition-colors duration-300">
                            {otherCase.title}
                          </h4>

                          {/* Excerpt */}
                          <p className="text-[10px] lg:text-xs text-gray-600 leading-relaxed line-clamp-3">
                            {otherCase.excerpt}
                          </p>

                          {/* Link "Leia mais" */}
                          <div className="flex items-center gap-2 text-[#53C3BD] text-[10px] lg:text-xs font-semibold
                                        group-hover:gap-3 transition-all">
                            <span>LEIA MAIS</span>
                            <ArrowRight className="w-3 h-3 lg:w-4 lg:h-4" />
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Mensagem caso não haja outros cases */}
                {otherCases.length === 0 && (
                  <motion.p
                    className="text-gray-500 text-sm italic text-center py-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                  >
                    Nenhum outro case disponível no momento.
                  </motion.p>
                )}
              </aside>

            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}
