import { Component, inject } from '@angular/core';
import { ThemeService } from '../services/theme.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="fixed top-0 w-full z-50 bg-white/80 dark:bg-dark-900/80 backdrop-blur-md border-b border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center gap-2">
            <!-- Logo Icon -->
            <div class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
              <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="8" width="6" height="6" rx="1.5" />
                <rect x="15" y="3" width="6" height="6" rx="1.5" />
                <rect x="15" y="13" width="6" height="6" rx="1.5" />
                <path d="M9 11h3v-5h3" />
                <path d="M12 11v5h3" />
              </svg>
            </div>
            <span class="font-bold text-xl tracking-tight text-slate-900 dark:text-white">ChartFlow</span>
          </div>
          
          <div class="hidden md:flex items-center gap-6">
            <div class="flex items-baseline space-x-8">
              <a href="#features" class="text-slate-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-500 transition-colors px-3 py-2 rounded-md text-sm font-medium">Características</a>
              <a href="#community" class="text-slate-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-500 transition-colors px-3 py-2 rounded-md text-sm font-medium">Comunidad</a>
              <a href="https://github.com/JustDevRolon/chartflowCode" target="_blank" class="text-slate-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-500 transition-colors px-3 py-2 rounded-md text-sm font-medium">GitHub</a>
            </div>

            <!-- Theme Toggle Button -->
            <button 
              (click)="themeService.toggleTheme()" 
              class="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-gray-400 dark:hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label="Toggle Dark Mode">
              @if (themeService.darkMode()) {
                <!-- Sun Icon -->
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              } @else {
                <!-- Moon Icon -->
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              }
            </button>

            <a href="https://justdevrolon.github.io/chartflow/" target="_blank" class="bg-slate-900 dark:bg-white text-white dark:text-dark-900 hover:bg-slate-800 dark:hover:bg-gray-100 px-4 py-2 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-xl">
              Iniciar Editor
            </a>
          </div>

          <!-- Mobile Menu Button (Simplified for this view) -->
          <div class="md:hidden flex items-center gap-4">
             <button 
              (click)="themeService.toggleTheme()" 
              class="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-gray-400 dark:hover:bg-white/5 transition-colors">
              @if (themeService.darkMode()) {
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              } @else {
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              }
            </button>
             <a href="https://github.com/JustDevRolon/chartflowCode" target="_blank" class="bg-brand-600 text-white px-3 py-2 rounded-lg text-sm font-semibold">
              Editor
            </a>
          </div>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  themeService = inject(ThemeService);
}