'use client'

import Link from 'next/link'
import { MessageCircle, Linkedin, Instagram, Calendar } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const menuLinks = [
    { name: 'Home', href: '/' },
    { name: 'Quem somos', href: '/quem-somos' },
    { name: 'Cases', href: '/cases' },
    { name: 'Conheça nossos serviços', href: '/#servicos' },
    { name: 'Contato', href: '/#contato' },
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
    <footer className="bg-[#2D3E50] text-white">
      {/* Conteúdo Principal do Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">

          {/* COLUNA 1 - Logo e Tagline */}
          <div className="space-y-4">
            {/* Logo */}
            <div className="flex items-center gap-1">
              <span className="text-2xl lg:text-3xl font-bold text-white">
                GESCORP
              </span>
              <span className="text-2xl lg:text-3xl font-bold text-[#53C3BD]">
                GO
              </span>
            </div>

            {/* Tagline */}
            <p className="text-gray-300 text-sm lg:text-base leading-relaxed max-w-xs">
              Potencialize a gestão da sua obra com mobilidade
            </p>
          </div>

          {/* COLUNA 2 - Menu */}
          <div className="space-y-4">
            <h3 className="text-lg lg:text-xl font-bold text-white">
              Menu
            </h3>
            <nav>
              <ul className="space-y-3">
                {menuLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-[#53C3BD]
                               transition-colors duration-300
                               text-sm lg:text-base inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* COLUNA 3 - CTA e Redes Sociais */}
          <div className="space-y-6">
            {/* Botão CTA */}
            <Link
              href="https://calendly.com/comercial-gescorpgo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2
                       bg-[#53C3BD] text-white font-semibold
                       px-6 py-3 rounded-lg
                       hover:bg-[#42a39d] transition-colors duration-300
                       shadow-md hover:shadow-lg
                       w-full md:w-auto"
            >
              <Calendar className="w-5 h-5" />
              Agende uma Reunião
            </Link>

            {/* Redes Sociais */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-transparent border-2 border-white
                           flex items-center justify-center
                           hover:bg-[#53C3BD] hover:border-[#53C3BD]
                           transition-all duration-300
                           group"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-600/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <p className="text-center text-gray-400 text-sm">
            GESCORPGO © {currentYear} – TODOS DIREITOS RESERVADOS
          </p>
        </div>
      </div>
    </footer>
  )
}
