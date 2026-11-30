import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="topbar">
      <div class="brand-lockup">
        <div class="brand-mark">AC</div>
        <div>
          <div class="brand-name">AulaCursos</div>
          <div class="brand-caption">GESTIÓN ACADÉMICA</div>
        </div>
      </div>
      <div class="topbar-right">
        <span class="semester-chip">PROYECTO INTEGRADOR · I PARCIAL</span>
        <div class="avatar">AM</div>
      </div>
    </header>
  `
})
export class AppHeaderComponent {}
