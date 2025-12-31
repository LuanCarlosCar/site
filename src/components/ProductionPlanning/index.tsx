'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import {
  Check,
  ChevronLeft,
  ChevronRight,
  TrendingUp
} from 'lucide-react'

interface Feature {
  title: string
  description: string
}

interface SlideContent {
  id: number
  category: string
  subtitle: string
  title: string
  features: Feature[]
  image: string
  imageAlt: string
}

export default function ProductionPlanning() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [direction, setDirection] = useState(0)

  const slides: SlideContent[] = [
    {
      id: 1,
      category: 'Planejamento de Produção',
      subtitle: 'Medição de Avanço Físico • Dashboards • Diário de Obras',
      title: 'O controle da sua obra na palma da sua mão',
      features: [
        {
          title: 'Sincronização com MS-Project',
          description: 'Cronograma sincronizado com o App de medição de avanço físico da obra e com o Portal Web'
        },
        {
          title: 'Mobilidade',
          description: 'App Mobile exclusivo para captura de dados de medição, datas reais de execução, registro de fotos, fornecedores e ocorrências'
        },
        {
          title: 'Replanejamento de atividades',
          description: 'Retroalimentação automática das metas de produção para o Engenheiro da Obra'
        }
      ],
     image: '/img/slide/1.png',
      imageAlt: 'App de medição de obra'
    },
    {
      id: 2,
      category: 'Planejamento de Produção',
      subtitle: 'Medição de Avanço Físico • Dashboards • Diário de Obras',
      title: 'Análise dos desvios de produção',
      features: [
        {
          title: 'Planejamento Semanal',
          description: 'Acompanhamento de curto prazo, com divisão semanal das metas de produção'
        },
        {
          title: 'Previsto x Realizado Mensal',
          description: 'Comparativo mês a mês do real executado com relação às curvas Planejado, Baseline Contratual e Desafio'
        },
        {
          title: 'Dashboard Gerencial',
          description: 'Dashboard automatizado com dados históricos, evolução da obra na linha do tempo, curva S, acompanhamento de datas marco e registro fotográfico.'
        }
      ],
      image: '/img/planning-mockup-2.png',
      imageAlt: 'Dashboard de produção'
    },
    {
      id: 3,
      category: 'Planejamento de Produção',
      subtitle: 'Medição de Avanço Físico • Dashboards • Diário de Obras',
      title: 'Monitoramento do dia a dia na obra',
      features: [
        {
          title: 'Integrações',
          description: 'Integração com tarefas previstas em Cronograma, inspeções em FVM, fotos do App de Medição e arquivos de catraca'
        },
        {
          title: 'Informações consolidadas',
          description: 'Registro de atividades, efetivo, equipamentos, fotos, condições climáticas e ocorrências em um relatório padronizado'
        },
        {
          title: 'Aprovações',
          description: 'Fluxo de aprovação digital configurado de acordo com os níveis de hierarquia da empresa'
        }
      ],
      image: '/img/planning-mockup-3.png',
      imageAlt: 'Diário de obras digital'
    }
  ]

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 1
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 1
    })
  }

  const swipeConfidenceThreshold = 10000
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity
  }

  const paginate = (newDirection: number) => {
    setDirection(newDirection)
    setCurrentSlide((prev) => {
      const next = prev + newDirection
      if (next < 0) return slides.length - 1
      if (next >= slides.length) return 0
      return next
    })
  }

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1)
    setCurrentSlide(index)
  }

  return (
    <section id="planejamento" className="relative pb-12 lg:pb-20 bg-white overflow-hidden ">
      <div className="w-full px-6 lg:px-8">

        <div className="relative">
          {/* Setas de Navegação - Desktop */}
          <button
            onClick={() => paginate(-1)}
            className="absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 z-30
                     bg-white hover:bg-[#53C3BD] text-[#53C3BD] hover:text-white
                     p-3 lg:p-4 rounded-full shadow-xl
                     transition-all duration-300
                     hidden md:flex items-center justify-center"
            aria-label="Slide anterior"
          >
            <ChevronLeft className="w-6 h-6 lg:w-7 lg:h-7" />
          </button>

          <button
            onClick={() => paginate(1)}
            className="absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 z-30
                     bg-white hover:bg-[#53C3BD] text-[#53C3BD] hover:text-white
                     p-3 lg:p-4 rounded-full shadow-xl
                     transition-all duration-300
                     hidden md:flex items-center justify-center"
            aria-label="Próximo slide"
          >
            <ChevronRight className="w-6 h-6 lg:w-7 lg:h-7" />
          </button>

          {/* Carousel Container */}
          <div className="relative min-h-[850px] md:min-h-[650px] lg:min-h-[700px] pb-8">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentSlide}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 400, damping: 35 },
                  opacity: { duration: 0 }
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x)

                  if (swipe < -swipeConfidenceThreshold) {
                    paginate(1)
                  } else if (swipe > swipeConfidenceThreshold) {
                    paginate(-1)
                  }
                }}
                className="absolute inset-0 w-full"
              >
                <div className="grid lg:grid-cols-[40%_60%] gap-6 lg:gap-8 items-center h-full px-12 md:px-16 lg:px-20">
                  {/* COLUNA ESQUERDA - Conteúdo */}
                  <div className="space-y-4 lg:space-y-6 order-2 lg:order-1">
                    {/* Categoria com Ícone */}
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-[#53C3BD]" />
                      <h3 className="text-[#53C3BD] text-base lg:text-lg font-bold">
                        {slides[currentSlide].category}
                      </h3>
                    </div>

                    {/* Subtítulo */}
                    <p className="text-xs lg:text-sm text-gray-500 font-medium">
                      {slides[currentSlide].subtitle}
                    </p>

                    {/* Título Principal */}
                    <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900 leading-tight">
                      {slides[currentSlide].title}
                    </h2>

                    {/* Features List */}
                    <ul className="space-y-4 lg:space-y-5">
                      {slides[currentSlide].features.map((feature, index) => (
                        <li key={index} className="flex gap-3">
                          <div className="flex-shrink-0 mt-0.5">
                            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                              <Check className="w-3 h-3 text-green-600" />
                            </div>
                          </div>
                          <div>
                            <h4 className="text-base lg:text-lg font-semibold text-gray-900 mb-1">
                              {feature.title}
                            </h4>
                            <p className="text-sm lg:text-base text-gray-600 leading-relaxed">
                              {feature.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                      <Link
                        href="https://calendly.com/comercial-gescorpgo"
                        target="_blank"
                        className="inline-flex items-center justify-center gap-2
                                 bg-[#53C3BD] text-white font-semibold text-sm lg:text-base
                                 px-5 lg:px-6 py-2.5 lg:py-3 rounded-lg
                                 hover:bg-[#42a39d] transition-colors duration-300
                                 shadow-md hover:shadow-lg"
                      >
                        Agende uma Reunião
                      </Link>
                      <Link
                        href="https://wa.me/5512983180048"
                        target="_blank"
                        className="inline-flex items-center justify-center gap-2
                                 border-2 border-[#53C3BD] text-[#53C3BD] font-semibold text-sm lg:text-base
                                 px-5 lg:px-6 py-2.5 lg:py-3 rounded-lg
                                 hover:bg-[#53C3BD] hover:text-white transition-all duration-300"
                      >
                        Entre em contato
                      </Link>
                    </div>
                  </div>

                  {/* COLUNA DIREITA - Imagem Mockup */}
                  <div className="relative h-full flex items-center justify-center order-1 lg:order-2">
                    <div className="relative w-full">
                      {/* Background decorativo */}
                      <div className="absolute -inset-4 bg-gradient-to-br from-[#53C3BD]/20 to-transparent rounded-3xl blur-2xl" />

                      {/* Imagem */}
                      <div className="relative z-10">
                        <Image
                          src={slides[currentSlide].image}
                          alt={slides[currentSlide].imageAlt}
                          width={1800}
                          height={1350}
                          className="w-full h-auto drop-shadow-2xl"
                          priority={currentSlide === 0}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-8 md:mt-10 lg:mt-12">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full
                  ${currentSlide === index
                    ? 'w-8 h-3 bg-[#53C3BD]'
                    : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
                  }`}
                aria-label={`Ir para slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}