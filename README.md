API Testing - PetStore (Cypress)

Este proyecto contiene pruebas automatizadas de servicios REST
utilizando Cypress contra la API pública de PetStore.

El objetivo es validar el flujo completo CRUD (Crear, Consultar,
Actualizar y Eliminar) de un usuario mediante peticiones HTTP.

------------------------------------------------------------------------

TECNOLOGÍAS UTILIZADAS

-   Node.js
-   Cypress
-   JavaScript
-   API pública: https://petstore.swagger.io

------------------------------------------------------------------------

REQUISITOS PREVIOS

Antes de ejecutar el proyecto debes tener instalado:

-   Node.js (versión 14 o superior)
-   npm (incluido con Node.js)

Puedes verificar tu instalación ejecutando:

node -v npm -v

Si no tienes Node.js puedes descargarlo desde: https://nodejs.org

------------------------------------------------------------------------

PASO 1: CLONAR EL REPOSITORIO

git clone https://github.com/jesenia2596/api-testig-cypress.git

Luego ingresar al proyecto:

cd api-testig-cypress

------------------------------------------------------------------------

PASO 2: INSTALAR DEPENDENCIAS

Ejecuta:

npm install

Esto descargará Cypress y todas las dependencias necesarias.

------------------------------------------------------------------------

PASO 3: EJECUTAR LAS PRUEBAS

npm run test

Esto ejecutará todas las pruebas automáticamente desde la terminal y
mostrará el resultado en consola.

OPCIÓN 2 - Ejecutar en modo interactivo (con interfaz gráfica)

npm run open

Se abrirá la interfaz de Cypress donde podrás:

-   Ver los archivos de prueba
-   Ejecutarlos manualmente
-   Visualizar cada request y response

------------------------------------------------------------------------

CASOS DE PRUEBA IMPLEMENTADOS

El archivo principal se encuentra en:

cypress/e2e/user.cy.js

La suite ejecuta el siguiente flujo completo:

1.  Crear un usuario con datos dinámicos (evita conflictos en
    ejecuciones repetidas)
2.  Consultar el usuario creado
3.  Actualizar nombre y correo
4.  Validar que los datos fueron actualizados correctamente
5.  Eliminar el usuario
6.  Confirmar que el usuario ya no existe

------------------------------------------------------------------------

CONFIGURACIÓN

La configuración principal del proyecto está en:

cypress.config.js

La base URL configurada es:

https://petstore.swagger.io/v2


BUENAS PRÁCTICAS APLICADAS

-   Uso de datos dinámicos para evitar colisiones
-   Validación de status codes
-   Validación de estructura y contenido de respuesta
-   Flujo CRUD completo en una sola ejecución
-   Código limpio y fácil de mantener

------------------------------------------------------------------------

NOTAS IMPORTANTES

La API PetStore es un entorno público de pruebas. En algunos casos puede
presentar comportamientos inconsistentes si múltiples ejecuciones usan
el mismo username.

Por esta razón se generan datos únicos en cada ejecución.

------------------------------------------------------------------------

POSIBLES MEJORAS FUTURAS

-   Integración con CI/CD (GitHub Actions)
-   Generación de reportes HTML
-   Uso de fixtures para datos
-   Separación por escenarios
-   Manejo de variables de entorno

------------------------------------------------------------------------

AUTOR

Proyecto desarrollado como ejercicio técnico de automatización de
pruebas API utilizando Cypress.
