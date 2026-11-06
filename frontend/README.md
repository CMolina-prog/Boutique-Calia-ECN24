# Angular inicial

Proyecto de inicio preparado como workspace Angular standalone (CSS, sin SSR ni rutas).
Componentes: encabezado, inicio y pie-pagina. Tres interfaces en `src/app/models/`.

## Para instalar/ejecutar en una computadora con Internet
1. Instale Node.js compatible con Angular 21 (Node 20.19+ o 22.12+).
2. Entre a esta carpeta y ejecute `npm install`.
3. Ejecute `npm start` y abra `http://localhost:4200`.

**Validación pendiente**: el entorno usado para preparar este proyecto no tiene acceso
al registro de npm para instalar Angular, por lo que no se pudo comprobar el arranque.
Se recomienda ejecutar el proyecto y, si el docente exige generación con CLI, crearlo
mediante `npx @angular/cli@21 new frontend --style=css --ssr=false --routing=false`,
conservar estos archivos en `src/app`, y probar con `ng serve`.
