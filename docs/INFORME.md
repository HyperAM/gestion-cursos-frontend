# Proyecto integrador: Sistema web de gestión de cursos

**Universidad de Guayaquil**  
**Carrera:** Ingeniería en Software — Séptimo semestre  
**Asignatura:** Desarrollo de Aplicaciones Web Avanzado  
**Curso:** SOF-S-NO-7-4  
**Docente:** Ing. Joel Barba  
**Integrantes:** Ariel Alejandro Mera Cedeño y Ángel Geovanny Cedeño Medina

## 1. Introducción

AulaCursos es una propuesta de aplicación web para organizar información básica de cursos académicos. El proyecto se estructura en dos partes: una interfaz desarrollada con Angular y una API REST construida con ASP.NET Core. La actividad permite aplicar componentes, formularios, estilos, modelos, servicios, controladores e interacción mediante operaciones CRUD.

## 2. Objetivo

Desarrollar una aplicación web básica de gestión de cursos que permita consultar, registrar, actualizar y eliminar cursos, utilizando una lista en memoria en el backend y una interfaz organizada en componentes.

## 3. Frontend Angular

El frontend se encuentra en este repositorio y utiliza Angular 17, TypeScript y Bootstrap 5.3.

### Componentes

- **AppHeaderComponent:** presenta la identidad del sistema y el contexto del proyecto.
- **CourseListComponent:** recorre la colección y muestra identificador, nombre, docente y estado. Incluye acciones para editar, cambiar estado y eliminar.
- **CourseFormComponent:** permite registrar o editar un curso mediante campos enlazados con `ngModel` y validaciones básicas.
- **AppFooterComponent:** muestra información institucional.
- **AppComponent:** coordina la información, los componentes y las operaciones de la vista.

Se aplican interpolación, `*ngFor`, `*ngIf`, eventos `(click)`, formularios con `ngModel` y estilos de Bootstrap complementados con CSS.

Los registros del frontend se manejan localmente en memoria. La integración mediante HttpClient no forma parte del alcance de esta fase.

## 4. Backend ASP.NET Core Web API

El backend se encuentra en [HyperAM/gestion-cursos-backend](https://github.com/HyperAM/gestion-cursos-backend) y está desarrollado sobre .NET 8.

### Organización

- **Modelo Curso:** contiene `Id`, `Nombre`, `Docente` y `Activo`.
- **Interfaz ICursoService:** define las operaciones disponibles para administrar cursos.
- **Servicio CursoService:** mantiene tres registros iniciales en una lista en memoria y contiene métodos para obtener todos los cursos, consultar por identificador, agregar, actualizar y eliminar.
- **Controlador CursosController:** expone las operaciones HTTP y utiliza el servicio mediante inyección de dependencias.
- **Program.cs:** registra el servicio como singleton y configura controladores y Swagger.

### Endpoints

| Método | Ruta | Propósito | Respuesta prevista |
|---|---|---|---|
| GET | `/api/cursos` | Consultar todos los cursos | 200 |
| GET | `/api/cursos/{id}` | Consultar un curso | 200 / 404 |
| POST | `/api/cursos` | Registrar un curso | 201 |
| PUT | `/api/cursos/{id}` | Actualizar un curso | 204 / 404 |
| DELETE | `/api/cursos/{id}` | Eliminar un curso | 204 / 404 |

## 5. Validación de la API

En la carpeta `postman` del repositorio backend se encuentra la colección `GestionCursos.postman_collection.json`, organizada para recorrer los cinco endpoints. Las solicitudes están preparadas con aserciones para revisar el código HTTP, la estructura de los datos y el identificador creado.

También se incluye `scripts/smoke-test.mjs`, que ejecuta solicitudes HTTP reales contra una API iniciada en `http://localhost:5000`. El script permite revisar GET de todos, GET por ID, POST, PUT, DELETE y la respuesta 404 posterior a la eliminación.

Los códigos de la tabla corresponden a las respuestas previstas por los atributos y acciones implementados en el controlador. Para registrar resultados observados, la colección debe ejecutarse con la API en funcionamiento.

## 6. Alcance

El proyecto utiliza datos en memoria. No incorpora SQL Server, Entity Framework Core, autenticación, consumo HTTP desde Angular ni despliegue en contenedores, de acuerdo con los requerimientos del primer parcial.

## 7. Conclusión

El desarrollo de AulaCursos permite relacionar la organización de una interfaz por componentes con la estructura de una API REST. En Angular se trabajan formularios, directivas, eventos y estilos; en ASP.NET Core se organizan modelos, servicios y controladores, aplicando inyección de dependencias y operaciones CRUD. La separación de responsabilidades facilita comprender el recorrido de los datos y deja una base para ampliar el sistema en asignaturas posteriores.

## 8. Enlaces de código fuente

- [Repositorio frontend Angular](https://github.com/HyperAM/gestion-cursos-frontend)
- [Repositorio backend ASP.NET Core](https://github.com/HyperAM/gestion-cursos-backend)
