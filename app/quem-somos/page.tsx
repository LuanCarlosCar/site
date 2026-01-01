'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Header from '@/src/components/Header'
import Footer from "@/src/components/Footer";
import { Target, Eye, Maximize2, X, RotateCw } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function QuemSomosPage() {
  const [isImageExpanded, setIsImageExpanded] = useState(false)
  const [showRotateHint, setShowRotateHint] = useState(false)

  // Fechar modal com tecla ESC e bloquear scroll
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsImageExpanded(false)
    }

    if (isImageExpanded) {
      window.addEventListener('keydown', handleEsc)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      window.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = 'unset'
    }
  }, [isImageExpanded])

  // Detectar orientação do dispositivo quando imagem expandida
  useEffect(() => {
    const checkOrientation = () => {
      if (!isImageExpanded) {
        setShowRotateHint(false)
        return
      }

      const isMobile = window.innerWidth < 768
      const isPortrait = window.innerHeight > window.innerWidth
      setShowRotateHint(isMobile && isPortrait)
    }

    checkOrientation()
    window.addEventListener('resize', checkOrientation)
    window.addEventListener('orientationchange', checkOrientation)

    return () => {
      window.removeEventListener('resize', checkOrientation)
      window.removeEventListener('orientationchange', checkOrientation)
    }
  }, [isImageExpanded])
  const content = {
    missao: {
      title: 'MISSÃO',
      text: 'Ser o principal parceiro dos nossos clientes na digitalização dos processos da construção civil, por meio de um atendimento personalizado frente às suas demandas de negócio, criando tecnologia para otimização do controle de obras.'
    },
    visao: {
      title: 'VISÃO',
      text: 'Ser referência nacional em transformação digital para a construção civil, capacitando profissionais e empresas a alcançarem novos patamares de excelência e produtividade, por meio da nossa tecnologia.'
    },
    timelineIntro: 'Conheça um pouco mais da nossa trajetória:'
  }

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
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.h1
              className="text-4xl lg:text-5xl xl:text-6xl font-bold text-center text-gray-900"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Quem somos
            </motion.h1>
          </div>
        </motion.section>

        {/* MISSÃO E VISÃO SECTION */}
        <section className="relative py-10 lg:py-14 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">

            <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">

              {/* CARD MISSÃO */}
              <motion.div
                className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border border-gray-100
                         hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
              >
                <div className="space-y-4">
                  {/* Ícone */}
                  <div className="w-14 h-14 bg-[#53C3BD]/10 rounded-full
                                flex items-center justify-center">
                    <Target className="w-7 h-7 text-[#53C3BD]" />
                  </div>

                  {/* Título */}
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
                    {content.missao.title}
                  </h2>

                  {/* Texto */}
                  <p className="text-base lg:text-lg text-gray-600 leading-relaxed">
                    {content.missao.text}
                  </p>
                </div>
              </motion.div>

              {/* CARD VISÃO */}
              <motion.div
                className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border border-gray-100
                         hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
              >
                <div className="space-y-4">
                  {/* Ícone */}
                  <div className="w-14 h-14 bg-[#53C3BD]/10 rounded-full
                                flex items-center justify-center">
                    <Eye className="w-7 h-7 text-[#53C3BD]" />
                  </div>

                  {/* Título */}
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
                    {content.visao.title}
                  </h2>

                  {/* Texto */}
                  <p className="text-base lg:text-lg text-gray-600 leading-relaxed">
                    {content.visao.text}
                  </p>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* TIMELINE SECTION */}
        <section className="relative py-10 lg:py-14 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">

            {/* Título da Timeline */}
            <motion.h2
              className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6 lg:mb-8 text-center lg:text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              {content.timelineIntro}
            </motion.h2>

            {/* Imagem da Timeline */}
            <motion.div
              className="relative w-full overflow-hidden rounded-2xl shadow-2xl cursor-pointer group"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              onClick={() => setIsImageExpanded(true)}
            >
              {/* Background decorativo */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#53C3BD]/5 to-transparent -z-10" />

              {/* Overlay hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

              {/* Ícone de expandir */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-3
                            shadow-lg group-hover:bg-[#53C3BD] group-hover:text-white
                            transition-all duration-300 z-10">
                <Maximize2 className="w-5 h-5" />
              </div>

              {/* Texto indicativo */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm
                            px-4 py-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100
                            transition-opacity duration-300 z-10">
                <p className="text-sm font-medium text-gray-700">Clique para expandir</p>
              </div>

              {/* Imagem */}
              <Image
                src="/img/time-line.jpg"
                alt="Trajetória da GescorpGo - Linha do tempo"
                width={1400}
                height={600}
                className="w-full h-auto"
                priority
              />
            </motion.div>

            {/* Decoração adicional (opcional) */}
            <motion.div
              className="mt-4 lg:mt-6 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <p className="text-gray-500 text-sm lg:text-base italic">
                Uma jornada de inovação e crescimento na construção civil
              </p>
            </motion.div>

          </div>
        </section>

      </main>

      <Footer />

      {/* Indicador de Rotação - Mobile Portrait */}
      <AnimatePresence>
        {showRotateHint && (
          <motion.div
            className="fixed bottom-6 left-6 z-[60] bg-[#53C3BD] text-white rounded-2xl
                     shadow-2xl px-4 py-3 flex items-center gap-3 max-w-[280px]"
            initial={{ opacity: 0, x: -100, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -100, scale: 0.8 }}
            transition={{ duration: 0.5, type: 'spring' }}
          >
            {/* Ícone animado */}
            <motion.div
              animate={{
                rotate: [0, -20, 20, -20, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1
              }}
            >
              <RotateCw className="w-6 h-6 flex-shrink-0" />
            </motion.div>

            {/* Texto */}
            <div className="text-sm font-medium leading-tight">
              <p className="font-bold">Gire o celular!</p>
              <p className="text-xs opacity-90">Visualize melhor a timeline</p>
            </div>

            {/* Pulso decorativo */}
            <motion.div
              className="absolute inset-0 bg-[#53C3BD] rounded-2xl -z-10"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.5, 0, 0.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de Imagem Expandida */}
      <AnimatePresence>
        {isImageExpanded && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsImageExpanded(false)}
          >
            {/* Botão de fechar */}
            <button
              className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm
                       rounded-full p-3 text-white transition-colors duration-200 z-10"
              onClick={() => setIsImageExpanded(false)}
              aria-label="Fechar imagem expandida"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Texto de instrução */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-sm
                          px-4 py-2 rounded-full text-white text-sm">
              Clique em qualquer lugar para fechar
            </div>

            {/* Imagem expandida */}
            <motion.div
              className="relative w-[95vw] max-h-[90vh] overflow-auto rounded-lg"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src="/img/time-line.jpg"
                alt="Trajetória da GescorpGo - Linha do tempo (expandida)"
                width={2800}
                height={1200}
                className="w-full h-auto rounded-lg shadow-2xl"
                quality={100}
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
