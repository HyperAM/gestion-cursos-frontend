import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Curso } from '../../models/course.model';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="panel courses-panel">
      <div class="panel-heading">
        <div>
          <p class="eyebrow">DIRECTORIO ACADÉMICO</p>
          <h2>Listado de cursos</h2>
          <p class="panel-description">Administra los cursos registrados en el sistema.</p>
        </div>
        <span class="count-pill">{{ cursos.length }} registros</span>
      </div>

      <div class="table-responsive">
        <table class="table course-table align-middle mb-0">
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">CURSO</th>
              <th scope="col">DOCENTE</th>
              <th scope="col">ESTADO</th>
              <th scope="col" class="text-end">ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let curso of cursos; trackBy: trackById">
              <td><span class="id-tag">#{{ curso.id.toString().padStart(3, '0') }}</span></td>
              <td>
                <div class="course-name">{{ curso.nombre }}</div>
                <div class="course-subtitle">Programa académico</div>
              </td>
              <td>{{ curso.docente }}</td>
              <td>
                <span class="status-badge" [class.status-active]="curso.activo" [class.status-inactive]="!curso.activo">
                  <span class="status-dot"></span>{{ curso.activo ? 'Activo' : 'Inactivo' }}
                </span>
              </td>
              <td>
                <div class="action-group">
                  <button class="icon-action edit-action" type="button" title="Editar curso" aria-label="Editar curso" (click)="editar.emit(curso)">✎</button>
                  <button class="icon-action toggle-action" type="button" [title]="curso.activo ? 'Desactivar curso' : 'Activar curso'" (click)="cambiarEstado.emit(curso)">{{ curso.activo ? 'Ⅱ' : '▶' }}</button>
                  <button class="icon-action delete-action" type="button" title="Eliminar curso" aria-label="Eliminar curso" (click)="eliminar.emit(curso.id)">⌫</button>
                </div>
              </td>
            </tr>
            <tr *ngIf="cursos.length === 0">
              <td colspan="5" class="empty-state">No hay cursos registrados. Utiliza "Nuevo curso" para agregar el primero.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="table-footnote"><span class="footnote-dot"></span> Los cambios realizados en esta vista se conservan en memoria mientras la aplicación está abierta.</div>
    </section>
  `
})
export class CourseListComponent {
  @Input({ required: true }) cursos: Curso[] = [];
  @Output() editar = new EventEmitter<Curso>();
  @Output() eliminar = new EventEmitter<number>();
  @Output() cambiarEstado = new EventEmitter<Curso>();

  trackById(_index: number, curso: Curso): number { return curso.id; }
}
