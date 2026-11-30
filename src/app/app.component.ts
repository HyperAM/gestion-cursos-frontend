import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AppHeaderComponent } from './components/app-header/app-header.component';
import { CourseFormComponent } from './components/course-form/course-form.component';
import { CourseListComponent } from './components/course-list/course-list.component';
import { AppFooterComponent } from './components/app-footer/app-footer.component';
import { Curso, CursoFormValue } from './models/course.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AppHeaderComponent, CourseFormComponent, CourseListComponent, AppFooterComponent],
  template: `
    <app-header></app-header>
    <main class="page-shell">
      <section class="welcome-row">
        <div>
          <div class="breadcrumb-line">Inicio <span>/</span> Gestión académica <span>/</span> Cursos</div>
          <p class="eyebrow page-eyebrow">PANEL DE ADMINISTRACIÓN</p>
          <h1>Gestión de cursos</h1>
          <p class="page-lead">Organiza la oferta académica y mantén la información de tus cursos al día.</p>
        </div>
        <button type="button" class="btn btn-primary new-course-button" (click)="abrirNuevo()"><span class="plus-symbol">＋</span> Nuevo curso</button>
      </section>

      <section class="summary-grid" aria-label="Resumen de cursos">
        <article class="summary-card">
          <div class="summary-icon icon-blue">▤</div>
          <div><p>Total de cursos</p><strong>{{ cursos.length.toString().padStart(2, '0') }}</strong><span>Registros del sistema</span></div>
          <div class="summary-corner">01</div>
        </article>
        <article class="summary-card">
          <div class="summary-icon icon-green">✓</div>
          <div><p>Cursos activos</p><strong>{{ totalActivos.toString().padStart(2, '0') }}</strong><span>Disponibles actualmente</span></div>
          <div class="summary-corner">02</div>
        </article>
        <article class="summary-card">
          <div class="summary-icon icon-amber">◷</div>
          <div><p>Cursos inactivos</p><strong>{{ totalInactivos.toString().padStart(2, '0') }}</strong><span>Fuera de oferta</span></div>
          <div class="summary-corner">03</div>
        </article>
      </section>

      <div class="notice-strip"><span class="notice-icon">i</span><span>Los registros de esta vista se administran localmente en memoria, según el alcance del primer parcial.</span></div>
      <app-course-list [cursos]="cursos" (editar)="editarCurso($event)" (eliminar)="eliminarCurso($event)" (cambiarEstado)="cambiarEstado($event)"></app-course-list>
      <app-footer></app-footer>
    </main>
    <app-course-form [visible]="formVisible" [curso]="cursoSeleccionado" (cerrar)="cerrarFormulario()" (guardarCurso)="guardarCurso($event)"></app-course-form>
    <div class="toast-message" *ngIf="mensaje">{{ mensaje }}</div>
  `
})
export class AppComponent {
  cursos: Curso[] = [
    { id: 1, nombre: 'Desarrollo de Aplicaciones Web', docente: 'Ing. Joel Barba', activo: true },
    { id: 2, nombre: 'Arquitectura de Software', docente: 'Mgs. Karina López', activo: true },
    { id: 3, nombre: 'Bases de Datos Avanzadas', docente: 'Ing. Carlos Mendoza', activo: false },
    { id: 4, nombre: 'Gestión de Proyectos TI', docente: 'Mgs. Patricia Ruiz', activo: true }
  ];
  formVisible = false;
  cursoSeleccionado: Curso | null = null;
  mensaje = '';
  private siguienteId = 5;
  private mensajeTimer?: ReturnType<typeof setTimeout>;

  get totalActivos(): number { return this.cursos.filter(curso => curso.activo).length; }
  get totalInactivos(): number { return this.cursos.length - this.totalActivos; }

  abrirNuevo(): void { this.cursoSeleccionado = null; this.formVisible = true; }
  editarCurso(curso: Curso): void { this.cursoSeleccionado = { ...curso }; this.formVisible = true; }
  cerrarFormulario(): void { this.formVisible = false; this.cursoSeleccionado = null; }

  guardarCurso(datos: CursoFormValue): void {
    if (this.cursoSeleccionado) {
      this.cursos = this.cursos.map(curso => curso.id === this.cursoSeleccionado?.id ? { ...curso, ...datos } : curso);
      this.mostrarMensaje('Curso actualizado correctamente.');
    } else {
      this.cursos = [...this.cursos, { id: this.siguienteId++, ...datos }];
      this.mostrarMensaje('Curso registrado correctamente.');
    }
    this.cerrarFormulario();
  }

  cambiarEstado(curso: Curso): void {
    this.cursos = this.cursos.map(item => item.id === curso.id ? { ...item, activo: !item.activo } : item);
    this.mostrarMensaje('Estado del curso actualizado.');
  }

  eliminarCurso(id: number): void {
    const curso = this.cursos.find(item => item.id === id);
    if (!curso || !window.confirm(`¿Deseas eliminar el curso "${curso.nombre}"?`)) return;
    this.cursos = this.cursos.filter(item => item.id !== id);
    this.mostrarMensaje('Curso eliminado correctamente.');
  }

  private mostrarMensaje(texto: string): void {
    this.mensaje = texto;
    if (this.mensajeTimer) clearTimeout(this.mensajeTimer);
    this.mensajeTimer = setTimeout(() => this.mensaje = '', 2800);
  }
}
