# AulaCursos — Sistema web de gestión de cursos

Proyecto integrador del primer parcial de **Desarrollo de Aplicaciones Web Avanzado**.

## Información académica

- **Universidad:** Universidad de Guayaquil
- **Carrera:** Ingeniería en Software
- **Nivel:** Séptimo semestre
- **Curso:** SOF-S-NO-7-4
- **Docente:** Ing. Joel Barba
- **Integrantes:** Ariel Alejandro Mera Cedeño y Ángel Geovanny Cedeño Medina

## Repositorios

- **Frontend Angular:** https://github.com/HyperAM/gestion-cursos-frontend
- **Backend ASP.NET Core:** https://github.com/HyperAM/gestion-cursos-backend

## Frontend

Aplicación desarrollada con Angular 17, TypeScript y Bootstrap 5.3. Incluye encabezado, resumen de cursos, listado, formulario de registro y edición, cambio de estado y eliminación.

### Funcionalidades y conceptos

- Componentes standalone.
- Interpolación y directivas `*ngFor` y `*ngIf`.
- Eventos `(click)` y enlace de datos `[(ngModel)]`.
- Validación de campos del formulario.
- Administración local en memoria.

### Ejecución

Requisitos: Node.js compatible con Angular 17 y npm.

```bash
npm install
npm start
```

La aplicación inicia en `http://localhost:4200`.

## Backend

El código de la API, los endpoints, la colección Postman y el script de validación se encuentran en el [repositorio backend](https://github.com/HyperAM/gestion-cursos-backend).

## Alcance

La guía del primer parcial solicita una aplicación Angular y una API ASP.NET Core con operaciones CRUD sobre una lista en memoria. No requiere base de datos, Entity Framework Core, autenticación ni consumo del backend desde Angular mediante HttpClient.

## Documentación

El documento académico también está disponible en [formato PDF](docs/Informe_Proyecto_Gestion_de_Cursos.pdf). La descripción en Markdown, arquitectura, componentes y casos de prueba previstos está en [docs/INFORME.md](docs/INFORME.md).

## Evidencias de validación del backend

La colección Postman se ejecutó mediante Newman en GitHub Actions. Los resultados reales de las cinco solicitudes están documentados en [el repositorio backend](https://github.com/HyperAM/gestion-cursos-backend/blob/main/docs/RESULTADOS_POSTMAN.md), junto con el [registro de ejecución](https://github.com/HyperAM/gestion-cursos-backend/actions/runs/46340123126).
