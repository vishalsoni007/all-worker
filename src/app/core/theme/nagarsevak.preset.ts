import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

/**
 * Aura + saffron/navy brand. Primary buttons use saffron #FF9933 with navy text
 * (≈7.7:1, WCAG AA) — white on saffron would only reach ≈2.2:1.
 * Loaded lazily by theme.resolver.ts; keep colours in sync with styles/abstracts/_variables.scss.
 */
export const NagarsevakPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#fff8ed', 100: '#ffedd4', 200: '#ffd7a8', 300: '#ffba70', 400: '#ff9933',
      500: '#f57f17', 600: '#dc5f0a', 700: '#b6420b', 800: '#923410', 900: '#782c10', 950: '#451405'
    },
    colorScheme: {
      light: {
        surface: { 0: '#ffffff', 50: '#fffaf4', 100: '#f6f7f9', 200: '#e6e9ee', 300: '#cfd6df', 400: '#9aa6b5', 500: '#6b7a8c', 600: '#4b5a6c', 700: '#33435a', 800: '#1d3048', 900: '#0B1F3A', 950: '#061426' },
        primary: { color: '{primary.400}', contrastColor: '#0B1F3A', hoverColor: '{primary.300}', activeColor: '{primary.500}' },
        highlight: { background: '#fff0da', focusBackground: '#ffe2ba', color: '#78350f', focusColor: '#78350f' }
      },
      dark: {
        surface: { 0: '#ffffff', 50: '#e7ecf3', 100: '#cfd8e5', 200: '#9dafc4', 300: '#7f93ab', 400: '#5f7590', 500: '#445a76', 600: '#2c4462', 700: '#18314f', 800: '#102741', 900: '#0B1F3A', 950: '#061426' },
        primary: { color: '{primary.400}', contrastColor: '#0B1F3A', hoverColor: '{primary.300}', activeColor: '{primary.200}' },
        highlight: { background: 'rgba(255,153,51,.18)', focusBackground: 'rgba(255,153,51,.28)', color: '#ffd7a8', focusColor: '#ffffff' }
      }
    }
  }
});
