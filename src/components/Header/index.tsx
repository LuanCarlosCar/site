'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, X } from 'lucide-react'

interface HeaderProps {
  logoUrl?: string
}

export default function Header({ logoUrl = '/logo.png' }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  const servicesItems = [
    { name: 'Planejamento de Produção', href: '/servicos/planejamento-producao' },
    { name: 'Custos e Suprimentos', href: '/servicos/custos-suprimentos' },
    { name: 'Controle de Qualidade', href: '/servicos/controle-qualidade' },
    { name: 'Segurança do Trabalho', href: '/servicos/seguranca-trabalho' },
    { name: 'Meio Ambiente', href: '/servicos/meio-ambiente' },
  ]

  // Detectar scroll para adicionar sombra
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Fechar dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServicesDropdownOpen(false)
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        const target = event.target as HTMLElement
        if (!target.closest('button[aria-label="Abrir menu"]')) {
          setIsMobileMenuOpen(false)
        }
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Prevenir scroll quando menu mobile está aberto
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
        isScrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
         
          <div >
            <Link href="/" className="flex items-center">
              <Image
                src='/logo.png'
                alt="GescorpGo Logo"
                width={160}
                height={40}
                className="h-5 w-auto "
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex lg:items-center lg:gap-8">
            <Link
              href="/"
              className={`text-base font-medium transition-colors duration-200 hover:text-[#53C3BD] ${
                pathname === '/' ? 'text-[#53C3BD]' : 'text-gray-700'
              }`}
            >
              Início
            </Link>

            <Link
              href="/quem-somos"
              className={`text-base font-medium transition-colors duration-200 hover:text-[#53C3BD] ${
                pathname === '/quem-somos' ? 'text-[#53C3BD]' : 'text-gray-700'
              }`}
            >
              Quem somos
            </Link>

            {/* Dropdown - Conheça nossos serviços */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => setIsServicesDropdownOpen(true)}
              onMouseLeave={() => setIsServicesDropdownOpen(false)}
            >
              <button
                className={`flex items-center gap-1 text-base font-medium transition-colors duration-200 hover:text-[#53C3BD] ${
                  pathname?.startsWith('/servicos') ? 'text-[#53C3BD]' : 'text-gray-700'
                }`}
                aria-expanded={isServicesDropdownOpen}
                aria-haspopup="true"
              >
                Conheça nossos serviços
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    isServicesDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              {isServicesDropdownOpen && (
                <div className="absolute left-0 top-full  w-64 rounded-lg border border-gray-200 bg-white shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="py-2">
                    {servicesItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors duration-150 hover:bg-[#53C3BD]/10 hover:text-[#53C3BD]"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/cases"
              className={`text-base font-medium transition-colors duration-200 hover:text-[#53C3BD] ${
                pathname === '/cases' ? 'text-[#53C3BD]' : 'text-gray-700'
              }`}
            >
              Cases
            </Link>

            <Link
              href="/contato"
              className={`text-base font-medium transition-colors duration-200 hover:text-[#53C3BD] ${
                pathname === '/contato' ? 'text-[#53C3BD]' : 'text-gray-700'
              }`}
            >
              Contato
            </Link>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex lg:items-center lg:gap-4">
            <Link
              href="https://portal.gescorpgo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border-2 border-[#53C3BD] px-4 py-2 text-sm font-semibold text-[#53C3BD] transition-all duration-200 hover:bg-[#53C3BD] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#53C3BD] focus:ring-offset-2"
            >
              Login
            </Link>
            <Link
              href="/agendar-reuniao"
              className="rounded-md bg-[#53C3BD] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#45ABA6] focus:outline-none focus:ring-2 focus:ring-[#53C3BD] focus:ring-offset-2"
            >
              Agende uma Reunião
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="rounded-md p-2 text-gray-700 transition-colors duration-200 hover:bg-gray-100 lg:hidden focus:outline-none focus:ring-2 focus:ring-[#53C3BD]"
            aria-label="Abrir menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          className="fixed inset-x-0 top-16 bottom-0 z-40 bg-white shadow-lg lg:hidden animate-in slide-in-from-right duration-300"
        >
          <nav className="flex h-full flex-col overflow-y-auto px-6 py-6">
            {/* Mobile CTAs */}
            <div className="mb-6 flex flex-col gap-3">
              <Link
                href="https://portal.gescorpgo.com/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
                className="rounded-md border-2 border-[#53C3BD] px-4 py-2.5 text-center text-sm font-semibold text-[#53C3BD] transition-all duration-200 hover:bg-[#53C3BD] hover:text-white"
              >
                Login
              </Link>
              <Link
                href="/agendar-reuniao"
                onClick={closeMobileMenu}
                className="rounded-md bg-[#53C3BD] px-6 py-2.5 text-center text-sm font-semibold text-white transition-all duration-200 hover:bg-[#45ABA6]"
              >
                Agende uma Reunião
              </Link>
            </div>

            {/* Mobile Navigation Links */}
            <div className="flex flex-col gap-1 border-t border-gray-200 pt-6">
              <Link
                href="/"
                onClick={closeMobileMenu}
                className={`rounded-md px-4 py-3 text-base font-medium transition-colors duration-200 hover:bg-gray-100 hover:text-[#53C3BD] ${
                  pathname === '/' ? 'text-[#53C3BD] bg-gray-100' : 'text-gray-700'
                }`}
              >
                Início
              </Link>

              <Link
                href="/quem-somos"
                onClick={closeMobileMenu}
                className={`rounded-md px-4 py-3 text-base font-medium transition-colors duration-200 hover:bg-gray-100 hover:text-[#53C3BD] ${
                  pathname === '/quem-somos' ? 'text-[#53C3BD] bg-gray-100' : 'text-gray-700'
                }`}
              >
                Quem somos
              </Link>

              {/* Mobile Services Dropdown */}
              <div>
                <button
                  onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                  className={`flex w-full items-center justify-between rounded-md px-4 py-3 text-base font-medium transition-colors duration-200 hover:bg-gray-100 hover:text-[#53C3BD] ${
                    pathname?.startsWith('/servicos') ? 'text-[#53C3BD] bg-gray-100' : 'text-gray-700'
                  }`}
                  aria-expanded={isServicesDropdownOpen}
                >
                  Conheça nossos serviços
                  <ChevronDown
                    className={`h-5 w-5 transition-transform duration-300 ${
                      isServicesDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isServicesDropdownOpen && (
                  <div className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-[#53C3BD] pl-4 animate-in fade-in slide-in-from-top-1 duration-200">
                    {servicesItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeMobileMenu}
                        className="rounded-md px-4 py-2.5 text-sm font-medium text-gray-600 transition-colors duration-150 hover:bg-[#53C3BD]/10 hover:text-[#53C3BD]"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/cases"
                onClick={closeMobileMenu}
                className={`rounded-md px-4 py-3 text-base font-medium transition-colors duration-200 hover:bg-gray-100 hover:text-[#53C3BD] ${
                  pathname === '/cases' ? 'text-[#53C3BD] bg-gray-100' : 'text-gray-700'
                }`}
              >
                Cases
              </Link>

              <Link
                href="/contato"
                onClick={closeMobileMenu}
                className={`rounded-md px-4 py-3 text-base font-medium transition-colors duration-200 hover:bg-gray-100 hover:text-[#53C3BD] ${
                  pathname === '/contato' ? 'text-[#53C3BD] bg-gray-100' : 'text-gray-700'
                }`}
              >
                Contato
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
