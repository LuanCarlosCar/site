'use client'

import { motion } from 'framer-motion'
import Header from '@/src/components/Header'
import Footer from '@/src/components/Footer'
import CaseCard from '@/src/cases/components/Card'
import { cases } from '@/src/data/cases'

export default function CasesPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen">

        {/* HERO SECTION */}
        <motion.section
          className="relative bg-gradient-to-b from-[#B8E6E3] to-[#D4F1EF] py-12 lg:py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center space-y-4">
            <motion.h1
              className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Cases de Sucesso
            </motion.h1>

            <motion.p
              className="text-base lg:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Descubra como empresas do setor otimizaram a gestão de obras com a GescorpGO
            </motion.p>
          </div>
        </motion.section>

        {/* LISTAGEM DE CASES */}
        <section className="relative py-10 lg:py-14 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">

            {/* Grid de Cards - 4 colunas em telas grandes */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {cases.map((caseStudy, index) => (
                <CaseCard
                  key={caseStudy.id}
                  caseStudy={caseStudy}
                  index={index}
                />
              ))}
            </div>

            {/* Mensagem caso não haja cases */}
            {cases.length === 0 && (
              <motion.div
                className="text-center py-16 lg:py-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-lg text-gray-600">
                  Em breve compartilharemos casos de sucesso com você.
                </p>
              </motion.div>
            )}

          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}
