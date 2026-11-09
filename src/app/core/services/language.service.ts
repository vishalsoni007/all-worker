import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export type LanguageCode = 'en' | 'hi' | 'mr';
export interface LanguageOption { code: LanguageCode; label: string; nativeLabel: string; short: string; }

const STORAGE_KEY = 'ward45-language';

/**
 * Wraps ngx-translate. Brand labels (nav, hero CTAs, headline) stay Hinglish in `en.json`;
 * `hi.json` and `mr.json` carry Devanagari versions. Only body text differs in English.
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);
  readonly options: LanguageOption[] = [
    { code: 'en', label: 'English', nativeLabel: 'English', short: 'EN' },
    { code: 'hi', label: 'Hindi', nativeLabel: 'हिंदी', short: 'हिं' },
    { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी', short: 'मरा' }
  ];
  readonly current = signal<LanguageCode>(this.savedLanguage());

  constructor() {
    this.translate.addLangs(this.options.map(item => item.code));
    this.translate.setFallbackLang('en');
    this.use(this.current());
  }

  use(code: LanguageCode): void {
    this.current.set(code);
    this.translate.use(code);
    this.document.documentElement.lang = code;
    try { localStorage.setItem(STORAGE_KEY, code); } catch { /* storage can be unavailable */ }
  }

  option(code: LanguageCode = this.current()): LanguageOption {
    return this.options.find(item => item.code === code) ?? this.options[0];
  }

  private savedLanguage(): LanguageCode {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'hi' || saved === 'mr') return saved;
    } catch { /* storage can be unavailable */ }
    return 'en';
  }
}
