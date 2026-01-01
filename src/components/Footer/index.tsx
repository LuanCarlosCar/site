'use client'

import Link from 'next/link'
import Image from 'next/image'
import { MessageCircle, Linkedin, Instagram, Calendar } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const menuLinks = [
    { name: 'Início', href: '/' },
    { name: 'Quem somos', href: '/quem-somos' },
    { name: 'Cases', href: '/cases' },
    { name: 'Conheça nossos serviços', href: '/#servicos' },
    { name: 'Contato', href: '/contato' },
  ]

  const socialLinks = [
    {
      name: 'WhatsApp',
      href: 'https://wa.me/5512988910258',
      icon: MessageCircle,
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/gescorpgo/',
      icon: Linkedin,
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/gescorpgo',
      icon: Instagram,
    },
  ]

  return (
    <footer className="bg-white border-t-4 border-[#53C3BD]">
      {/* Conteúdo Principal do Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">

          {/* COLUNA 1 - Logo e Tagline */}
          <div className="space-y-4">
            {/* Logo */}
            <Link href="/" className="inline-block">
              <Image
                src='/logo.png'
                alt="GescorpGo Logo"
                width={160}
                height={40}
                className="h-8 w-auto"
              />
            </Link>

            {/* Tagline */}
            <p className="text-gray-600 text-sm lg:text-base leading-relaxed max-w-xs">
              Potencialize a gestão da sua obra com mobilidade
            </p>

            {/* Redes Sociais */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white border-2 border-gray-200
                           flex items-center justify-center
                           hover:bg-[#53C3BD] hover:border-[#53C3BD]
                           transition-all duration-300
                           group shadow-sm hover:shadow-md"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5 text-gray-600 group-hover:text-white group-hover:scale-110 transition-all" />
                </Link>
              ))}
            </div>
          </div>

          {/* COLUNA 2 - Menu */}
          <div className="space-y-4">
            <h3 className="text-lg lg:text-xl font-bold text-black">
              Menu
            </h3>
            <nav>
              <ul className="space-y-3">
                {menuLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-gray-600 hover:text-[#53C3BD]
                               transition-colors duration-200
                               text-sm lg:text-base inline-block font-medium"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* COLUNA 3 - CTA */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg lg:text-xl font-bold text-black mb-4">
                Fale com a gente
              </h3>
              <p className="text-gray-600 text-sm lg:text-base mb-6">
                Agende uma reunião e descubra como podemos ajudar sua obra.
              </p>
            </div>

            {/* Botão CTA */}
            <Link
              href="https://calendly.com/comercial-gescorpgo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2
                       bg-[#53C3BD] text-white font-semibold
                       px-6 py-3 rounded-lg
                       hover:bg-[#42a39d] transition-all duration-300
                       shadow-md hover:shadow-lg hover:scale-105
                       w-full md:w-auto"
            >
              <Calendar className="w-5 h-5" />
              Agende uma Reunião
            </Link>
          </div>

        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">
            GESCORPGO © {currentYear} – TODOS DIREITOS RESERVADOS
          </p>
        </div>
      </div>
    </footer>
  )
}
