import { Component } from '@angular/core';

@Component({
  selector: 'app-pricing',
  standalone: true,
  template: `
    <section id="community" class="py-24 bg-slate-50 dark:bg-dark-900 relative transition-colors duration-300">
      <div class="absolute inset-0 bg-gradient-to-b from-white to-slate-50 dark:from-dark-800 dark:to-dark-900 opacity-50"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div class="rounded-3xl bg-gradient-to-r from-blue-50 to-purple-50 dark:from-brand-900/50 dark:to-purple-900/50 border border-slate-200 dark:border-white/10 p-12 text-center relative overflow-hidden shadow-xl dark:shadow-2xl transition-all duration-300">
          <!-- Decorator -->
          <div class="absolute -top-24 -right-24 w-64 h-64 bg-brand-500/10 dark:bg-brand-500 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-3xl opacity-50 dark:opacity-20"></div>
          <div class="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/10 dark:bg-purple-500 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-3xl opacity-50 dark:opacity-20"></div>

          <h2 class="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 relative z-10">Gratis para todos, por siempre.</h2>
          <p class="text-xl text-slate-600 dark:text-gray-300 max-w-2xl mx-auto mb-10 relative z-10">
            ChartFlow es un proyecto hecho con pasión dedicado a hacer la diagramación accesible para todos los desarrolladores.
            Sin tarifas ocultas, sin funciones "Pro" bloqueadas.
          </p>
          
          <div class="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
            <a href="https://github.com/JustDevRolon/chartflowCode" target="_blank" class="px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white dark:bg-white dark:text-dark-900 dark:hover:bg-gray-100 rounded-xl font-bold transition-colors shadow-lg">
              Empieza a Construir Ahora
            </a>
            <a href="https://github.com/JustDevRolon/chartflowCode" target="_blank" class="px-8 py-4 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-white/10 dark:border-white/20 dark:text-white dark:hover:bg-white/20 rounded-xl font-bold transition-colors flex items-center justify-center gap-2">
              <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd" /></svg>
              Ver Código Fuente
            </a>
          </div>

          <div class="mt-12 pt-12 border-t border-slate-200 dark:border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
            <div>
              <div class="text-3xl font-bold text-slate-900 dark:text-white mb-1">100%</div>
              <div class="text-brand-600 dark:text-brand-300 text-sm uppercase tracking-wider">Gratis</div>
            </div>
            <div>
               <div class="text-3xl font-bold text-slate-900 dark:text-white mb-1">MIT</div>
              <div class="text-brand-600 dark:text-brand-300 text-sm uppercase tracking-wider">Licencia</div>
            </div>
            <div>
               <div class="text-3xl font-bold text-slate-900 dark:text-white mb-1">Local</div>
              <div class="text-brand-600 dark:text-brand-300 text-sm uppercase tracking-wider">Almacenamiento</div>
            </div>
             <div>
               <div class="text-3xl font-bold text-slate-900 dark:text-white mb-1">Oscuro</div>
              <div class="text-brand-600 dark:text-brand-300 text-sm uppercase tracking-wider">Soporte Modo</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  `
})
export class PricingComponent {}