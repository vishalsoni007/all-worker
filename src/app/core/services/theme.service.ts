import { DOCUMENT } from '@angular/common';
import { effect, inject, Injectable, signal } from '@angular/core';

type AppTheme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  readonly theme = signal<AppTheme>(this.initialTheme());
  readonly dark = () => this.theme() === 'dark';

  constructor() {
    effect(() => {
      const dark = this.theme() === 'dark';
      this.document.documentElement.classList.toggle('app-dark', dark);
      this.document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
      try { localStorage.setItem('ward45-theme', this.theme()); } catch { /* storage can be unavailable */ }
    });
  }

  toggle(): void { this.theme.update(value => value === 'light' ? 'dark' : 'light'); }
  setDark(value: boolean): void { this.theme.set(value ? 'dark' : 'light'); }

  private initialTheme(): AppTheme {
    try {
      const saved = localStorage.getItem('ward45-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch { /* use system preference */ }
    return typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
}
