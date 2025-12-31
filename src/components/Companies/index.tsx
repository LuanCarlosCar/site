'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Company {
  name: string
  logo: string
}

export default function Companies() {
  const [isPaused, setIsPaused] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Lista de logos (ajustar conforme os arquivos em public/img/logo)
  const companies: Company[] = [
    { name: 'Passarelli', logo: '/img/logo/passarelli-6.png' },
    { name: 'Gafisa', logo: '/img/logo/gafisa-2.png' },
    { name: 'Tenda', logo: '/img/logo/tenda-4.png' },
    { name: 'P4 Engenharia', logo: '/img/logo/p4-3.png' },
    { name: 'Rocontec', logo: '/img/logo/rocontec-2.png' },
    { name: 'MPD', logo: '/img/logo/mpd-2.png' },
    { name: 'Alphaville', logo: '/img/logo/alphaville-2.png' },
    { name: 'EZTEC', logo: '/img/logo/EZTEC-3-3.png' },
    { name: 'Cury', logo: '/img/logo/cury-2.png' },
    { name: 'Brookfield', logo: '/img/logo/brookfield-2.png' },
    { name: 'THA Engenharia', logo: '/img/logo/tha-engenharia-3.png' },
    { name: 'Grupo Nortis', logo: '/img/logo/grupo-nortis-3.png' },
  ]

  // Duplicar logos para efeito infinito
  const duplicatedCompanies = [...companies, ...companies, ...companies]

  // Auto-scroll
  useEffect(() => {
    if (isPaused) return

    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    const scroll = () => {
      if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 3) {
        scrollContainer.scrollLeft = 0
      } else {
        scrollContainer.scrollLeft += 1
      }
    }

    const intervalId = setInterval(scroll, 30) // Velocidade do scroll

    return () => clearInterval(intervalId)
  }, [isPaused])

  // Navegação manual
  const handleScroll = (direction: 'left' | 'right') => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    // Pausar auto-scroll
    setIsPaused(true)

    const scrollAmount = 300
    const newPosition =
      direction === 'left'
        ? scrollContainer.scrollLeft - scrollAmount
        : scrollContainer.scrollLeft + scrollAmount

    scrollContainer.scrollTo({
      left: newPosition,
      behavior: 'smooth'
    })

    // Retomar auto-scroll após 3 segundos
    setTimeout(() => {
      setIsPaused(false)
    }, 3000)
  }

  return (
    <section className="relative py-16 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Título */}
        <h2 className="text-2xl lg:text-3xl font-bold text-center text-[#53C3BD] mb-12 lg:mb-16">
          Empresas que já investiram na eficiência de processos:
        </h2>

        {/* Container do Carrossel */}
        <div className="relative">

          {/* Seta Esquerda */}
          <button
            onClick={() => handleScroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20
                     bg-white hover:bg-[#53C3BD] text-[#53C3BD] hover:text-white
                     p-2 lg:p-3 rounded-full shadow-lg
                     transition-all duration-300
                     flex items-center justify-center
                     ml-2 lg:ml-0"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>

          {/* Carrossel */}
          <div
            ref={scrollRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="flex gap-8 lg:gap-12 overflow-x-scroll scroll-smooth
                     py-8 px-4"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {duplicatedCompanies.map((company, index) => (
              <div
                key={`${company.name}-${index}`}
                className="flex-shrink-0 flex items-center justify-center
                         w-32 h-20 lg:w-40 lg:h-24
                         grayscale hover:grayscale-0
                         opacity-70 hover:opacity-100
                         transition-all duration-300
                         cursor-pointer"
              >
                <Image
                  src={company.logo}
                  alt={company.name}
                  width={160}
                  height={100}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          {/* Seta Direita */}
          <button
            onClick={() => handleScroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20
                     bg-white hover:bg-[#53C3BD] text-[#53C3BD] hover:text-white
                     p-2 lg:p-3 rounded-full shadow-lg
                     transition-all duration-300
                     flex items-center justify-center
                     mr-2 lg:mr-0"
            aria-label="Próximo"
          >
            <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>

          {/* Gradientes laterais (efeito fade) */}
          <div className="absolute left-12 top-0 bottom-0 w-16 lg:w-24
                        bg-gradient-to-r from-white to-transparent
                        pointer-events-none z-[5]" />
          <div className="absolute right-12 top-0 bottom-0 w-16 lg:w-24
                        bg-gradient-to-l from-white to-transparent
                        pointer-events-none z-[5]" />
        </div>

      </div>
    </section>
  )
}
