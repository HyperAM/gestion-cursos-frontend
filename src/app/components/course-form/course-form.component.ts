import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Curso, CursoFormValue } from '../../models/course.model';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="modal-backdrop-custom" *ngIf="visible" (click)="cerrar.emit()">
      <section class="form-dialog" role="dialog" aria-modal="true" aria-labelledby="course-form-title" (click)="$event.stopPropagation()">
        <div class="dialog-heading">
          <div>
            <p class="eyebrow">{{ curso ? 'ACTUALIZACIÓN' : 'NUEVO REGISTRO' }}</p>
            <h2 id="course-form-title">{{ curso ? 'Editar curso' : 'Registrar curso' }}</h2>
          </div>
          <button type="button" class="close-dialog" aria-label="Cerrar" (click)="cerrar.emit()">×</button>
        </div>
        <p class="form-intro">Completa los datos para {{ curso ? 'actualizar' : 'crear' }} el registro académico.</p>
        <form #courseForm="ngForm" (ngSubmit)="guardar(courseForm.valid)">
          <div class="mb-3">
            <label class="form-label" for="nombre">Nombre del curso <span class="required-mark">*</span></label>
            <input id="nombre" name="nombre" class="form-control custom-input" [(ngModel)]="nombre" required minlength="3" maxlength="100" placeholder="Ej. Desarrollo de Aplicaciones Web">
            <div class="field-hint">Entre 3 y 100 caracteres.</div>
          </div>
          <div class="mb-3">
            <label class="form-label" for="docente">Docente responsable <span class="required-mark">*</span></label>
            <input id="docente" name="docente" class="form-control custom-input" [(ngModel)]="docente" required minlength="3" maxlength="100" placeholder="Nombre y apellido del docente">
          </div>
          <div class="mb-4">
            <label class="form-label" for="activo">Estado del curso</label>
            <select id="activo" name="activo" class="form-select custom-input" [(ngModel)]="activo">
              <option [ngValue]="true">Activo</option>
              <option [ngValue]="false">Inactivo</option>
            </select>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-light cancel-button" (click)="cerrar.emit()">Cancelar</button>
            <button type="submit" class="btn btn-primary save-button" [disabled]="!courseForm.valid">{{ curso ? 'Guardar cambios' : 'Crear curso' }}</button>
          </div>
        </form>
      </section>
    </div>
  `
})
export class CourseFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() curso: Curso | null = null;
  @Output() cerrar = new EventEmitter<void>();
  @Output() guardarCurso = new EventEmitter<CursoFormValue>();

  nombre = '';
  docente = '';
  activo = true;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['visible'] || changes['curso']) {
      this.nombre = this.curso?.nombre ?? '';
      this.docente = this.curso?.docente ?? '';
      this.activo = this.curso?.activo ?? true;
    }
  }

  guardar(esValido: boolean | null): void {
    if (esValido !== true) return;
    this.guardarCurso.emit({ nombre: this.nombre.trim(), docente: this.docente.trim(), activo: this.activo });
  }
}
