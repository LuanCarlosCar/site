'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

interface Company {
  name: string
  logo: string
}

export default function Companies() {
  const [isPaused, setIsPaused] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Lista de logos para o carrossel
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

  // Lista completa de todos os logos
  const allCompanies: Company[] = [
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
    { name: 'Patriani', logo: '/img/logo/PATRIANI-3.png' },
    { name: 'RMR', logo: '/img/logo/rmr-2.png' },
    { name: 'Setin', logo: '/img/logo/setin-2.png' },
    { name: 'Neoplan', logo: '/img/logo/neoplan-1.png' },
    { name: 'Tecnika', logo: '/img/logo/tecnika-2-3.png' },
    { name: 'R2X', logo: '/img/logo/r2x-e1744815263422-1.png' },
    { name: 'Vitra', logo: '/img/logo/vitra-1.png' },
    { name: 'RSMT', logo: '/img/logo/rsmt-2.png' },
    { name: 'STB', logo: '/img/logo/stb-e1744814745759-1.png' },
    { name: 'Lopes Kalil', logo: '/img/logo/LOPES-KALIL-2-3-e1744898944751.jpg' },
    { name: 'Bacaba', logo: '/img/logo/BACABA-2-3.png' },
    { name: 'GND', logo: '/img/logo/GND-2-2.png' },
    { name: 'Teixeira Duarte', logo: '/img/logo/teixeira-duarte-1.png' },
    { name: 'City', logo: '/img/logo/CITY-2-3.png' },
    { name: 'Carioca Engenharia', logo: '/img/logo/carioca-engenharia-e1720443676404-1.png' },
    { name: 'Diálogo Engenharia', logo: '/img/logo/dialogo-engenharia-e1720445093519-2.png' },
    { name: 'R Yazbek', logo: '/img/logo/r-yazbek-2.png' },
    { name: 'Matec', logo: '/img/logo/matec-1.png' },
    { name: 'Linka', logo: '/img/logo/linka-1-e1744900655265.png' },
    { name: 'EP', logo: '/img/logo/EP-6.png' },
    { name: 'Grife', logo: '/img/logo/GRIFE-3-3.png' },
    { name: 'M Engenharia', logo: '/img/logo/m-engenharia-e1744815406776-2.png' },
    { name: 'Construcompany', logo: '/img/logo/construcompany-2.png' },
    { name: 'Trisul', logo: '/img/logo/trisul-2.png' },
    { name: 'Ribeira', logo: '/img/logo/RIBEIRA-3-4-e1744900311835.png' },
    { name: 'SKR', logo: '/img/logo/skr-1.png' },
    { name: 'Vinx', logo: '/img/logo/VINX-2-2.jpg' },
    { name: 'Alves da Cunha', logo: '/img/logo/ALVES-DA-CUNHA-3-3.png' },
    { name: 'Graal', logo: '/img/logo/GRAAL-4-e1744898988309.jpg' },
    { name: 'LD', logo: '/img/logo/ld-e1744816860504-1.png' },
    { name: 'WPE', logo: '/img/logo/WPE-1-2-e1744900719446.png' },
    { name: 'Steelcorp', logo: '/img/logo/STEELCORP-3-3.png' },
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

    // Retomar auto-scroll após 1 segundo
    setTimeout(() => {
      setIsPaused(false)
    }, 1000)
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
          <div className="absolute left-0 top-0 bottom-0 w-24 lg:w-32
                        bg-gradient-to-r from-white to-transparent
                        pointer-events-none z-[5]" />
          <div className="absolute right-0 top-0 bottom-0 w-24 lg:w-32
                        bg-gradient-to-l from-white to-transparent
                        pointer-events-none z-[5]" />
        </div>

        {/* Botão Ver Mais */}
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#53C3BD] hover:bg-[#45a8a3] text-white cursor-pointer
                     px-8 py-3 rounded-lg font-semibold
                     transition-all duration-300
                     shadow-md hover:shadow-lg"
          >
            Ver Mais
          </button>
        </div>

      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header do Modal */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-[#53C3BD]">Clientes</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-500 hover:text-[#53C3BD] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Conteúdo do Modal */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {allCompanies.map((company, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center p-4
                             border border-gray-200 rounded-lg
                             grayscale hover:grayscale-0
                             opacity-70 hover:opacity-100
                             transition-all duration-300
                             hover:shadow-md
                             cursor-pointer"
                  >
                    <Image
                      src={company.logo}
                      alt={company.name}
                      width={120}
                      height={80}
                      className="w-full h-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
