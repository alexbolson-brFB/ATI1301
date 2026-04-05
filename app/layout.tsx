import React from "react"
import type { Metadata } from 'next'
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const instrumentSans = Instrument_Sans({ 
  subsets: ["latin"],
  variable: '--font-instrument'
});

const instrumentSerif = Instrument_Serif({ 
  subsets: ["latin"],
  weight: "400",
  variable: '--font-instrument-serif'
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains'
});

export const metadata: Metadata = {
  title: "FoundLab - Don't Trust. Verify.",
  description: 'Infraestrutura Auditável. The Programmable Trust Layer.',
  generator: 'v0.app',
  keywords: ['Zero-Persistence', 'Compliance', 'Fintech', 'Trust Infrastructure', 'Auditable'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
