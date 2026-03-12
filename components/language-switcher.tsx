'use client'

import { useLanguage } from '@/contexts/language-context'
import { SUPPORTED_LANGUAGES } from '@/lib/i18n'
import { Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          title={t('common.selectLanguage')}
        >
          <Globe className="h-5 w-5" />
          <span className="absolute -bottom-1 -right-1 h-3 w-3 bg-primary rounded-full text-xs flex items-center justify-center text-white text-[10px]">
            {language.toUpperCase()}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {Object.entries(SUPPORTED_LANGUAGES).map(([lang, name]) => (
          <DropdownMenuItem
            key={lang}
            onClick={() => setLanguage(lang as any)}
            className={language === lang ? 'bg-primary/20' : ''}
          >
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 flex items-center justify-center font-bold text-xs">
                {lang === 'ar' ? 'ع' : 'E'}
              </span>
              {name}
              {language === lang && (
                <span className="text-primary font-bold ml-2">✓</span>
              )}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
