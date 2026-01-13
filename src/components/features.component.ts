import { Component } from '@angular/core';

@Component({
  selector: 'app-features',
  standalone: true,
  template: `
    <section id="features" class="py-24 bg-white dark:bg-dark-800 relative overflow-hidden transition-colors duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Diagramas Profesionales, <br/><span class="text-brand-600 dark:text-brand-500">Cero Fricción</span></h2>
          <p class="text-slate-600 dark:text-gray-400 max-w-2xl mx-auto">Sin login, sin muros de pago, sin rastreo. Solo un lienzo poderoso para tus ideas.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Feature 1 -->
          <div class="p-8 rounded-2xl bg-slate-50 dark:bg-dark-900 border border-slate-200 dark:border-white/5 hover:border-brand-500/30 transition-all hover:translate-y-[-4px] group shadow-sm hover:shadow-md dark:shadow-none">
            <div class="w-12 h-12 bg-brand-100 dark:bg-brand-900/30 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-brand-600 dark:text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Privacidad Primero</h3>
            <p class="text-slate-600 dark:text-gray-400">No se requiere cuenta. Tus diagramas se guardan localmente en tu navegador o en tu dispositivo.</p>
          </div>

          <!-- Feature 2 -->
          <div class="p-8 rounded-2xl bg-slate-50 dark:bg-dark-900 border border-slate-200 dark:border-white/5 hover:border-brand-500/30 transition-all hover:translate-y-[-4px] group shadow-sm hover:shadow-md dark:shadow-none">
             <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-purple-600 dark:text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Formato Abierto</h3>
            <p class="text-slate-600 dark:text-gray-400">Importa y exporta fácilmente. Funciona con JSON para total flexibilidad y PNG para compartir.</p>
          </div>

          <!-- Feature 3 -->
          <div class="p-8 rounded-2xl bg-slate-50 dark:bg-dark-900 border border-slate-200 dark:border-white/5 hover:border-brand-500/30 transition-all hover:translate-y-[-4px] group shadow-sm hover:shadow-md dark:shadow-none">
             <div class="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-pink-600 dark:text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Código Abierto</h3>
            <p class="text-slate-600 dark:text-gray-400">100% gratis y open source. Contribuye al código, haz un fork o alójalo tú mismo. Licencia MIT.</p>
          </div>
        </div>
      </div>
    </section>
  `
})
export class FeaturesComponent {}