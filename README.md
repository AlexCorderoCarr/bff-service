# Indicadores Económicos de Chile

## Taller de Desarrollo Frontend & Backend for Frontend (BFF)

Universidad Técnica Federico Santa María.

## Integrantes

| Nombre completo |
|---|
| [Alex Patricio Cordero Carreño] |

## Descripción

Aplicación web desarrollada para consultar indicadores económicos de Chile mediante una arquitectura desacoplada compuesta por un frontend React 19 y un Backend for Frontend implementado en NestJS con TypeScript.

La fuente externa seleccionada es mindicador.cl, cuyo endpoint público es https://mindicador.cl/api.

## Arquitectura

El frontend utiliza React 19, Vite, Material UI, Bootstrap Grid y Utilities, React Router, Axios, Dayjs y Context API.

El BFF utiliza NestJS, TypeScript, HttpService, Axios y ConfigModule. Implementa DTOs diferenciados, un Mapper puro y mecanismos de resiliencia.

Flujo de comunicación:

React → bffClient → BFF NestJS → API pública.

El frontend no realiza peticiones directas a la API externa.

## Repositorios

- Backend: [URL del repositorio GitHub bff-service].
- Frontend: [URL del repositorio GitHub frontend-client].

## Requisitos

- Node.js 22.12 o superior dentro de la rama 22.
- npm.
- Git.

## Instalación del BFF

1. Clonar el repositorio backend.
2. Ingresar a la carpeta bff-service.
3. Ejecutar `npm ci`.
4. Crear el archivo `.env` utilizando `.env.example` como referencia.
5. Ejecutar `npm run start:dev`.

Variables de entorno:

- PORT=3000
- FRONTEND_ORIGIN=http://localhost:5173
- EXTERNAL_API_URL=https://mindicador.cl/api
- API_TIMEOUT=5000

Endpoint REST: GET http://localhost:3000/api/indicators

## Instalación del frontend

1. Clonar el repositorio frontend.
2. Ingresar a la carpeta frontend-client.
3. Ejecutar `npm ci`.
4. Ejecutar `npm run dev`.
5. Abrir http://localhost:5173.

Ambos servicios deben mantenerse ejecutándose simultáneamente.

## Rutas de navegación

- `/`: presentación del proyecto, arquitectura e integrantes.
- `/implementacion`: consulta de indicadores, búsqueda, filtros, tarjetas, tabla paginada y diálogos de detalle.

## Resiliencia

El BFF captura errores de conexión, respuestas HTTP fallidas, timeouts y respuestas sin indicadores válidos.

Si existen datos previamente recuperados, devuelve la última respuesta válida almacenada en memoria. En caso contrario, devuelve un arreglo vacío estructurado.

La respuesta degradada contiene `isFallback: true` y mantiene el contrato del DTO cliente.

## Prueba de fallback

1. Detener el BFF.
2. Cambiar temporalmente EXTERNAL_API_URL a http://127.0.0.1:65534.
3. Reiniciar el BFF.
4. Consultar http://localhost:3000/api/indicators.
5. Verificar que la respuesta HTTP sea 200 y que isFallback sea true.
6. Presionar Actualizar datos desde el frontend.
7. Comprobar la aparición de la alerta de modo degradado.
8. Restaurar la URL original y reiniciar el BFF.

El archivo `test/mock-api.cjs` permite simular adicionalmente errores HTTP 503, timeouts y respuestas inválidas.

## Verificación de arquitectura

Desde las herramientas de desarrollo del navegador, seleccionar Network y Fetch/XHR.

Al actualizar los datos, comprobar que la petición se dirige exclusivamente a http://localhost:3000/api/indicators.

## Compilación

Ejecutar `npm run build` dentro de cada repositorio para comprobar la compilación de ambos proyectos.

## Referencias técnicas

- React: https://react.dev/
- NestJS: https://docs.nestjs.com/
- Material UI: https://mui.com/
- Vite: https://vite.dev/
- React Router: https://reactrouter.com/
- Axios: https://axios-http.com/
- Dayjs: https://day.js/
- Bootstrap: https://getbootstrap.com/
- API pública: https://mindicador.cl/