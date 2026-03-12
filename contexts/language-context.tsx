'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import type { Language } from '@/lib/i18n'
import { DEFAULT_LANGUAGE, getDirection, t } from '@/lib/i18n'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  direction: 'ltr' | 'rtl'
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANGUAGE)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Load language from localStorage
    try {
      const saved = localStorage.getItem('language') as Language | null
      if (saved && (saved === 'ar' || saved === 'en')) {
        setLanguageState(saved)
      }
    } catch (error) {
      console.error('Failed to read language from localStorage:', error)
    }
    setMounted(true)
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    try {
      localStorage.setItem('language', lang)
      // Update HTML lang and dir attributes
      document.documentElement.lang = lang
      document.documentElement.dir = getDirection(lang)
    } catch (error) {
      console.error('Failed to save language to localStorage:', error)
    }
  }

  const direction = getDirection(language)
  const translate = (key: string) => t(language, key)

  return (
    <LanguageContext.Provider value={{ language, setLanguage, direction, t: translate }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
