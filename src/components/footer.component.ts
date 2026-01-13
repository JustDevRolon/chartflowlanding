import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-white dark:bg-dark-900 border-t border-slate-200 dark:border-white/10 py-12 transition-colors duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <div class="flex items-center gap-2 mb-4 md:mb-0">
             <!-- Consistent Footer Logo -->
             <div class="w-6 h-6 rounded bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
               <svg class="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="8" width="6" height="6" rx="1.5" />
                <rect x="15" y="3" width="6" height="6" rx="1.5" />
                <rect x="15" y="13" width="6" height="6" rx="1.5" />
                <path d="M9 11h3v-5h3" />
                <path d="M12 11v5h3" />
              </svg>
             </div>
             <span class="text-slate-900 dark:text-white font-bold text-lg">ChartFlow</span>
          </div>
          <div class="text-slate-500 dark:text-gray-500 text-sm">
            &copy; 2024 ChartFlow. Todos los derechos reservados.
          </div>
          <div class="flex space-x-6 mt-4 md:mt-0">
            <a href="#" class="text-slate-400 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors">Privacidad</a>
            <a href="#" class="text-slate-400 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors">Términos</a>
            <a href="#" class="text-slate-400 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}