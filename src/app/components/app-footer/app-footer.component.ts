import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="app-footer">
      <span>© 2026 · Universidad de Guayaquil</span>
      <span>Desarrollo de Aplicaciones Web Avanzado</span>
      <span class="footer-version">AULACURSOS <b>v1.0</b></span>
    </footer>
  `
})
export class AppFooterComponent {}
