
# Rumbo Sur - Agencia de Viajes

## Desarrollo Frontend II - PFY2202

- **Estudiante:** Valeria Acevedo
- **Institución:** Duoc UC
- **Semana:** 6
- **Actividad:** Evaluación Formativa 4 - Desarrollando y ejecutando pruebas unitarias.

## Descripción del proyecto

Rumbo Sur es una aplicación web desarrollada con React que permite explorar destinos turísticos de Chile, conocer sus actividades y consultar la disponibilidad de vuelos y hoteles mediante APIs REST y GraphQL simuladas.

El proyecto da continuidad a la evaluación sumativa de la semana 5, incorporando pruebas unitarias y de integración automatizadas, además de mejoras de modularidad y reutilización de componentes según la retroalimentación del docente.

## Tecnologías utilizadas

- React.
- Vite.
- JavaScript.
- React Router.
- API REST.
- GraphQL.
- Mock Service Worker (MSW).
- Jest.
- React Testing Library.
- Babel.
- JSDOM.
- Undici.
- CSS.
- Git y GitHub.

## Funcionalidades

- Navegación entre páginas mediante React Router.
- Consulta de destinos turísticos mediante REST.
- Consulta de vuelos y hoteles mediante GraphQL.
- Visualización de fechas, precios y disponibilidad.
- Manejo de estados de carga y errores.
- Reintento de solicitudes fallidas.
- Actualización del catálogo de destinos.
- Caché temporal e invalidación de datos.
- Cancelación de solicitudes.
- Manejo de rutas inexistentes.
- Diseño responsivo.
- Simulación de servicios backend mediante MSW.

## Mejoras respecto a la semana 5

A partir de la retroalimentación del docente, se incorporaron las siguientes mejoras:

### Modularidad y reutilización

Se extrajeron las tarjetas de las páginas principales en tres componentes independientes:

- `TarjetaDestino.jsx`: presenta información y actividades de los destinos turísticos.
- `TarjetaVuelo.jsx`: presenta información de vuelos, precios, fechas y disponibilidad.
- `TarjetaHotel.jsx`: presenta información de hoteles, fechas de estadía, precios y disponibilidad.

Los componentes reciben información mediante props, separando la lógica de consulta de la presentación de los datos.

También se centralizaron los formateadores de fechas y precios en `src/utils/formatos.js`, evitando duplicación de código.

### Compatibilidad entre navegadores

Se complementaron las evidencias de funcionamiento en distintos navegadores y se verificó la adaptación de la interfaz a dispositivos móviles.

### Limpieza del proyecto

Se eliminaron archivos innecesarios de la plantilla inicial de Vite y se actualizaron las exclusiones del archivo `.gitignore`.

## Estructura del proyecto

```text
src/
├── __tests__/
│   ├── App.test.jsx
│   ├── configuracion.test.jsx
│   ├── Destinos.test.jsx
│   ├── destinosService.test.js
│   ├── DetalleDestino.test.jsx
│   └── opcionesViajeService.test.js
├── components/
│   ├── TarjetaDestino.jsx
│   ├── TarjetaHotel.jsx
│   └── TarjetaVuelo.jsx
├── hooks/
├── mocks/
├── pages/
├── services/
├── utils/
│   └── formatos.js
├── App.jsx
├── index.css
└── main.jsx

__mocks__/
public/
Evidencias/
babel.config.cjs
jest.config.cjs
jest.setup.cjs
package.json
package-lock.json
vite.config.js
README.md
```

## Instalación y ejecución

El proyecto fue verificado utilizando Node.js 24.19.0.

Instalar las dependencias utilizando el archivo de bloqueo:

```bash
npm ci
```

Ejecutar la aplicación:

```bash
npm run dev
```

Generar la compilación de producción:

```bash
npm run build
```

## Pruebas automatizadas

Se implementaron pruebas unitarias y de integración mediante Jest y React Testing Library.

MSW permite interceptar las solicitudes REST y GraphQL durante las pruebas, simulando respuestas exitosas, errores y ausencia de información sin depender de un backend real.

### Organización de las pruebas

| Archivo | Pruebas |
|---|---:|
| configuracion.test.jsx | 1 |
| destinosService.test.js | 5 |
| Destinos.test.jsx | 5 |
| opcionesViajeService.test.js | 5 |
| DetalleDestino.test.jsx | 7 |
| App.test.jsx | 4 |
| **Total** | **27** |

### Casos evaluados

- Renderizado de componentes React.
- Obtención de destinos turísticos.
- Manejo de errores HTTP 404 y 500.
- Validación de respuestas incorrectas.
- Reutilización de datos almacenados en caché.
- Visualización de estados de carga.
- Actualización de destinos.
- Reintento de solicitudes fallidas.
- Consultas GraphQL.
- Manejo de errores GraphQL.
- Visualización de vuelos y hoteles.
- Opciones sin disponibilidad.
- Navegación entre páginas.
- Manejo de rutas inexistentes.

## Comandos de pruebas

Ejecutar todas las pruebas:

```bash
npm test
```

Ejecutar pruebas en modo observación:

```bash
npm run test:watch
```

Generar el informe de cobertura:

```bash
npm run test:coverage
```

## Resultados finales

- Archivos de pruebas exitosos: 6 de 6.
- Pruebas exitosas: 27 de 27.
- Pruebas fallidas: 0.

### Cobertura general

| Indicador | Mínimo requerido | Resultado final |
|---|---:|---:|
| Statements | 50% | 93.50% |
| Functions | 50% | 94.28% |
| Lines | 50% | 95.83% |
| Branches | No exigido | 80.89% |

Los resultados superan ampliamente el mínimo establecido en las instrucciones de la actividad.

### Cobertura de componentes reutilizables

| Componente | Sentencias | Funciones | Líneas |
|---|---:|---:|---:|
| TarjetaDestino.jsx | 100% | 100% | 100% |
| TarjetaVuelo.jsx | 100% | 100% | 100% |
| TarjetaHotel.jsx | 100% | 100% | 100% |

El archivo de formateadores compartidos también alcanzó un 100% de cobertura en sentencias y líneas.

### Informe HTML

El informe detallado de cobertura se genera automáticamente en:

`coverage/lcov-report/index.html`

Para abrirlo desde PowerShell:

```powershell
start coverage/lcov-report/index.html
```

## Evidencias de la semana 6

Las evidencias se encuentran en la carpeta [Evidencias/Semana6](Evidencias/Semana6/).

| N° | Evidencia |
|---|---|
| 01 | [Instalación de dependencias](Evidencias/Semana6/01_instalacion_dependencias.png) |
| 02 | [Ejecución de pruebas automatizadas](Evidencias/Semana6/02_pruebas_automatizadas.png) |
| 03 | [Cobertura definitiva](Evidencias/Semana6/03_cobertura_definitiva.png) |
| 04 | [Informe HTML de cobertura](Evidencias/Semana6/04_reporte_cobertura_html.png) |
| 05 | [Cobertura de componentes reutilizables](Evidencias/Semana6/05_cobertura_componentes_reutilizables.png) |
| 06 | [Compilación exitosa](Evidencias/Semana6/06_compilacion_exitosa.png) |
| 07 | [Auditoría de dependencias](Evidencias/Semana6/07_auditoria_dependencias.png) |
| 08 | [Página de inicio en Chrome](Evidencias/Semana6/08_inicio_chrome.png) |
| 09 | [Destinos turísticos en Chrome](Evidencias/Semana6/09_destinos_chrome.png) |
| 10 | [Vuelos y hoteles en Chrome](Evidencias/Semana6/10_vuelos_hoteles_chrome.png) |
| 11 | [Diseño responsivo](Evidencias/Semana6/11_diseno_responsivo.png) |
| 12 | [Prueba en Microsoft Edge](Evidencias/Semana6/12_prueba_edge.png) |
| 13 | Compatibilidad con navegador adicional |
| 14 | [Estructura final del proyecto](Evidencias/Semana6/14_estructura_proyecto.png) |

## Seguridad y compilación

Se verificó la instalación reproducible de dependencias mediante `npm ci` y la compilación de producción mediante Vite.

Se ejecutó una auditoría de dependencias de producción:

```bash
npm audit --omit=dev
```

El resultado fue de cero vulnerabilidades conocidas en las dependencias de producción.

La auditoría completa informó 18 vulnerabilidades moderadas en dependencias relacionadas con el entorno de desarrollo.

Durante las pruebas pueden aparecer advertencias asociadas al soporte experimental de módulos ESM de Node.js. Asimismo, Vite genera una advertencia sobre el tamaño de un archivo JavaScript compilado.

Estas advertencias no impidieron la instalación, ejecución de pruebas, compilación ni funcionamiento de la aplicación.


## Aplicación publicada

La aplicación Rumbo Sur se encuentra disponible en GitHub Pages:

[Acceder a Rumbo Sur](https://valeriaacevedoc.github.io/pruebas-unitarias-valeria-acevedo-PFY2202/)

El despliegue se realiza automáticamente mediante GitHub Actions, ejecutando las pruebas automatizadas y verificando la cobertura antes de publicar la aplicación.


## Conclusión

La incorporación de pruebas automatizadas permitió verificar el comportamiento de los servicios, componentes, navegación e integraciones REST y GraphQL de Rumbo Sur.

Se obtuvieron 27 pruebas exitosas y una cobertura superior al 90% en los tres indicadores exigidos por la actividad.

Además, las mejoras de modularidad y reutilización de componentes permitieron reducir la duplicación de código y facilitar el mantenimiento de la aplicación, dando respuesta a la retroalimentación recibida durante la semana anterior.

## Autora

Valeria Acevedo

Desarrollo Frontend II - PFY2202

Duoc UC - 2026
