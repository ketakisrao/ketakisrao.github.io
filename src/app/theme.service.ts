import { isPlatformBrowser } from '@angular/common';
import { Injectable, signal, effect, inject, PLATFORM_ID } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_KEY = 'user-theme';
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  // Create a signal for the current theme, initializing from local storage or system preference
  currentTheme = signal<'light' | 'dark'>('light');

  constructor() {
    this.initializeTheme();

    // Set up an effect that automatically applies the theme to the HTML tag when the signal changes
    effect(() => {
      const theme = this.currentTheme();
      if (!this.isBrowser) {
        return;
      }
      const root = document.documentElement;

      root.setAttribute('data-theme', theme);
      if (theme === 'dark') {
        root.classList.add('dark');
        root.classList.remove('light');
      } else {
        root.classList.add('light');
        root.classList.remove('dark');
      }

      localStorage.setItem(this.THEME_KEY, theme);
    });
  }

  toggleTheme() {
    this.currentTheme.update(theme => theme === 'light' ? 'dark' : 'light');
  }

  private initializeTheme() {
    if (!this.isBrowser) {
      return;
    }
    // Check local storage first
    const savedTheme = localStorage.getItem(this.THEME_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      this.currentTheme.set(savedTheme);
      return;
    }

    // Check system preference
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.currentTheme.set(systemPrefersDark ? 'dark' : 'light');
  }
}
