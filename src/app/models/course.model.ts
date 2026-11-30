export interface Curso {
  id: number;
  nombre: string;
  docente: string;
  activo: boolean;
}

export type CursoFormValue = Omit<Curso, 'id'>;
