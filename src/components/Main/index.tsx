'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  TrendingUp,
  FileText,
  Award,
  HardHat,
  Leaf,
  MessageCircle,
  Linkedin,
  Instagram
} from 'lucide-react'

interface ServiceCard {
  id: string
  title: string
  icon: React.ReactNode
  link: string
}

export default function Main() {
  const services: ServiceCard[] = [
    {
      id: 'planejamento',
      title: 'Planejamento de Produção',
      icon: <TrendingUp className="w-6 h-6" />,
      link: '#planejamento'
    },
    {
      id: 'custos',
      title: 'Custos e Suprimentos',
      icon: <FileText className="w-6 h-6" />,
      link: '#custos'
    },
    {
      id: 'qualidade',
      title: 'Controle de Qualidade',
      icon: <Award className="w-6 h-6" />,
      link: '#controle'
    },
    {
      id: 'seguranca',
      title: 'Segurança do Trabalho',
      icon: <HardHat className="w-6 h-6" />,
      link: '#seguranca'
    },
    {
      id: 'meio-ambiente',
      title: 'Meio Ambiente',
      icon: <Leaf className="w-6 h-6" />,
      link: '#meio'
    },
  ]

  return (
    <section className="relative min-h-screen bg-[#E8F7F6] overflow-hidden">
      {/* Container principal */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* COLUNA ESQUERDA - Conteúdo */}
          <div className="space-y-8">
            {/* Subtítulo */}
            <p className="text-[#53C3BD] text-sm lg:text-base font-semibold uppercase tracking-wide">
              Plataforma para Gestão de Obras
            </p>

            {/* Título Principal */}
            <h1 className="text-[2.7rem] font-bold leading-tight text-black">
              Potencialize a<br/> gestão da sua obra<br/> com{' '}
              <span className="text-[#53C3BD]">integração</span>
            </h1>

            {/* Pergunta */}
            <p className="text-lg  text-black">
              Quais áreas você gostaria de gerenciar na plataforma GescorpGO?
            </p>

            {/* Grid de Cards */}
            <div className="grid grid-cols-2 gap-4 lg:gap-6 pt-4">
              {services.map((service) => (
                <Link
                  key={service.id}
                  href={service.link}
                  className="group relative bg-white border-2 border-[#53C3BD] rounded-xl p-4
                           hover:bg-[#53C3BD] transition-all duration-300 cursor-pointer
                           shadow-sm hover:shadow-lg"
                >
                  <div className="flex flex-col items-center text-center space-y-2">
                    <div className="text-[#53C3BD] group-hover:text-white transition-colors duration-300">
                      {service.icon}
                    </div>
                    <p className="text-xs lg:text-sm font-medium text-gray-800
                                group-hover:text-white transition-colors duration-300">
                      {service.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* COLUNA DIREITA - Imagem com Overlay Animado */}
          <div className="relative lg:pl-8">
            {/* Div de Background Turquesa (ATRÁS) - COM ANIMAÇÃO */}
            <div
              className="absolute -right-8 -bottom-8 lg:-right-12 lg:-bottom-12
                       w-[95%] h-[95%] bg-[#53C3BD] rounded-3xl
                       animate-[slideInRight_1s_ease-out]"
            />

            {/* Container da Imagem (NA FRENTE) */}
            <div className="relative z-10">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/banner.png"
                  alt="Gestão de Obras"
                  width={600}
                  height={700}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </div>

            {/* Ícones Flutuantes de Redes Sociais */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20
                          flex flex-col gap-4">
              <Link
                href="https://wa.me/5512988910258"
                target="_blank"
                className="bg-white p-3 rounded-full shadow-lg
                         hover:scale-110 transition-transform duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-6 h-6 text-[#53C3BD]" />
              </Link>
              <Link
                href="https://www.linkedin.com/company/gescorpgo/"
                target="_blank"
                className="bg-white p-3 rounded-full shadow-lg
                         hover:scale-110 transition-transform duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6 text-[#53C3BD]" />
              </Link>
              <Link
                href="https://www.instagram.com/gescorpgo"
                target="_blank"
                className="bg-white p-3 rounded-full shadow-lg
                         hover:scale-110 transition-transform duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6 text-[#53C3BD]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
