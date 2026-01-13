import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      <!-- Background Effects -->
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
        <!-- Blobs: Use mix-blend-multiply for light mode, and opacity for dark mode -->
        <div class="absolute top-20 left-10 w-72 h-72 bg-purple-500/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 dark:opacity-20 animate-blob"></div>
        <div class="absolute top-20 right-10 w-72 h-72 bg-brand-500/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 dark:opacity-20 animate-blob animation-delay-2000"></div>
        <div class="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-500/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 dark:opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center max-w-4xl mx-auto mb-12">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-brand-600 dark:text-brand-500 text-sm font-medium mb-6 animate-slide-up">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            Ahora Open Source y Gratis
          </div>
          
          <h1 class="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight animate-slide-up text-slate-900 dark:text-white" style="animation-delay: 100ms">
            Crea Diagramas <br />
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-purple-600 dark:from-brand-500 dark:to-purple-500">Sin Límites</span>
          </h1>
          
          <p class="text-lg md:text-xl text-slate-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto animate-slide-up" style="animation-delay: 200ms">
            Una herramienta de diagramación potente y de código abierto.
            Sin registro. Tus datos permanecen en tu dispositivo.
            Diseñado para todos, para liberar tu creatividad.
          </p>

          <div class="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style="animation-delay: 300ms">
            <a href="https://justdevrolon.github.io/chartflow/" target="_blank"
              class="w-full sm:w-auto px-8 py-4 bg-brand-600 hover:bg-brand-700 dark:hover:bg-brand-500 text-white rounded-xl font-semibold transition-all shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 text-lg">
              <span>Empezar a Diagramar</span>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
            </a>
            <a href="https://github.com/JustDevRolon/chartflowCode" target="_blank"
              class="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-50 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2 shadow-sm dark:shadow-none">
              <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd" />
              </svg>
              GitHub
            </a>
          </div>
        </div>

        <!-- App Iframe Container -->
        <div class="relative mx-auto max-w-6xl animate-slide-up" style="animation-delay: 500ms">
          <div class="absolute -inset-1 bg-gradient-to-r from-brand-500 to-purple-600 rounded-2xl blur opacity-25"></div>
          
          <div class="relative rounded-xl border border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden bg-white dark:bg-dark-900 transition-colors duration-300">
            <!-- Browser Header -->
            <div class="flex items-center gap-2 px-4 py-3 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-dark-800 transition-colors duration-300">
               <div class="flex gap-2">
                 <div class="w-3 h-3 rounded-full bg-red-500/80"></div>
                 <div class="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                 <div class="w-3 h-3 rounded-full bg-green-500/80"></div>
               </div>
               <div class="mx-auto text-xs font-mono text-slate-500 dark:text-gray-500 truncate max-w-[80%]">
                 https://justdevrolon.github.io/chartflow/
               </div>
            </div>
            
            <!-- Live Iframe -->
            <div class="aspect-[16/9] w-full bg-white dark:bg-dark-900">
               <iframe 
                 src="https://justdevrolon.github.io/chartflow/" 
                 class="w-full h-full border-0"
                 title="Aplicación ChartFlow"
                 allow="clipboard-read; clipboard-write">
               </iframe>
            </div>
          </div>
        </div>

      </div>
    </section>
  `
})
export class HeroComponent {}