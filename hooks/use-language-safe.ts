'use client'

import { useLanguage } from '@/contexts/language-context'
import { DEFAULT_LANGUAGE, t as defaultT } from '@/lib/i18n'

export function useLanguageSafe() {
  try {
    return useLanguage()
  } catch (error) {
    // Fallback when LanguageProvider is not available
    return {
      language: DEFAULT_LANGUAGE,
      direction: DEFAULT_LANGUAGE === 'ar' ? 'rtl' : 'ltr',
      setLanguage: () => {},
      t: (key: string) => defaultT(DEFAULT_LANGUAGE, key),
    }
  }
}
