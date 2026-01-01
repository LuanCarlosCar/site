'use client'

import Link from 'next/link'
import { Calendar } from 'lucide-react'

export default function ScheduleButton() {
  return (
    <Link
      href="https://calendly.com/comercial-gescorpgo"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2
               bg-[#53C3BD] text-white font-semibold
               px-6 py-3 rounded-lg
               hover:bg-[#42a39d] transition-colors duration-300
               shadow-md hover:shadow-lg"
    >
      <Calendar className="w-5 h-5" />
      Agende uma Reunião
    </Link>
  )
}
