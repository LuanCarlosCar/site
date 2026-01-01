'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Clock, Video, ArrowLeft } from 'lucide-react'
import Cal, { getCalApi } from '@calcom/embed-react'

interface ScheduleModalProps {
  isOpen: boolean
  onClose: () => void
  calLink?: string // Ex: "comercial-gescorpgo/reuniao-online"
}

export default function ScheduleModal({
  isOpen,
  onClose,
  calLink = "comercial-gescorpgo/reuniao-online"
}: ScheduleModalProps) {

  // Lock scroll quando modal está aberto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  // Fechar com ESC
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  // Configurar Cal.com
  useEffect(() => {
    (async function () {
      const cal = await getCalApi()
      cal("ui", {
        theme: "light",
        styles: { branding: { brandColor: "#53C3BD" } },
        hideEventTypeDetails: false,
        layout: "month_view"
      })
    })()
  }, [])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div
                className="relative bg-white rounded-2xl shadow-2xl w-full max-w-6xl
                         overflow-hidden"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Botão Fechar (Mobile) */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 z-10 lg:hidden
                           w-10 h-10 bg-gray-100 rounded-full
                           flex items-center justify-center
                           hover:bg-gray-200 transition-colors"
                  aria-label="Fechar"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>

                <div className="grid lg:grid-cols-[400px,1fr] min-h-[600px]">

                  {/* COLUNA ESQUERDA - Informações */}
                  <div className="bg-white p-8 lg:p-10 flex flex-col border-r border-gray-100">

                    {/* Header */}
                    <div className="space-y-6 mb-auto">
                      {/* Botão Voltar */}
                      <button
                        onClick={onClose}
                        className="hidden lg:flex items-center justify-center
                                 w-10 h-10 rounded-full hover:bg-gray-100
                                 transition-colors"
                        aria-label="Voltar"
                      >
                        <ArrowLeft className="w-5 h-5 text-gray-600" />
                      </button>

                      {/* Logo */}
                      <div className="flex items-center gap-1">
                        <span className="text-2xl font-bold text-gray-900">
                          GESCORP
                        </span>
                        <span className="text-2xl font-bold text-[#53C3BD]">
                          GO
                        </span>
                      </div>

                      {/* Ícone Decorativo */}
                      <div className="w-16 h-16 bg-[#53C3BD]/10 rounded-2xl
                                    flex items-center justify-center">
                        <svg
                          className="w-10 h-10 text-[#53C3BD]"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                          />
                        </svg>
                      </div>

                      {/* Informações do Evento */}
                      <div className="space-y-4">
                        <p className="text-sm text-gray-500 font-medium">
                          Comercial GescorpGO
                        </p>

                        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
                          Reunião online
                        </h2>

                        {/* Duração */}
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock className="w-5 h-5" />
                          <span className="text-sm font-medium">1 hr</span>
                        </div>

                        {/* Detalhes */}
                        <div className="flex items-start gap-2 text-gray-600">
                          <Video className="w-5 h-5 mt-0.5 flex-shrink-0" />
                          <p className="text-sm">
                            Web conferencing details provided upon confirmation.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-8 pt-6 border-t border-gray-100">
                      <button className="text-sm text-blue-600 hover:text-blue-700
                                       font-medium transition-colors">
                        Cookie settings
                      </button>
                    </div>
                  </div>

                  {/* COLUNA DIREITA - Cal.com Embed */}
                  <div className="relative bg-white">
                    {/* Ribbon "Powered by" (Opcional) */}
                    <div className="absolute top-0 right-0 z-10">
                      <div className="bg-gray-800 text-white text-xs font-medium
                                    px-4 py-2 rounded-bl-lg">
                        Powered by Calendly
                      </div>
                    </div>

                    {/* Cal.com Embed */}
                    <div className="h-full min-h-[600px]">
                      <Cal
                        calLink={calLink}
                        style={{ width: "100%", height: "100%", overflow: "scroll" }}
                        config={{
                          layout: "month_view",
                          theme: "light"
                        }}
                      />
                    </div>
                  </div>

                </div>
              </motion.div>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
