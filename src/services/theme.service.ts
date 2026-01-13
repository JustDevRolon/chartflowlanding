import { Injectable, signal, effect, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private platformId = inject(PLATFORM_ID);
  
  // Signal to track theme state ('light' or 'dark')
  darkMode = signal<boolean>(false);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.initializeTheme();
    }

    // Effect to apply class to html element whenever signal changes
    effect(() => {
      if (isPlatformBrowser(this.platformId)) {
        const isDark = this.darkMode();
        const html = document.documentElement;
        
        if (isDark) {
          html.classList.add('dark');
          localStorage.setItem('theme', 'dark');
        } else {
          html.classList.remove('dark');
          localStorage.setItem('theme', 'light');
        }
      }
    });
  }

  private initializeTheme() {
    const storedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // Logic: 
    // 1. If stored preference exists, use it.
    // 2. If not, use system preference.
    // 3. Default to light (as system preference usually handles the fallback, but code defaults logic ensures explicit state).
    
    if (storedTheme === 'dark' || (!storedTheme && systemPrefersDark)) {
      this.darkMode.set(true);
    } else {
      this.darkMode.set(false);
    }
  }

  toggleTheme() {
    this.darkMode.update(current => !current);
  }
}