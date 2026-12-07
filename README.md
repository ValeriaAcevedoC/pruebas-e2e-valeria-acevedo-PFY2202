# Rumbo Sur – Pruebas unitarias y E2E

## Información del proyecto

- **Estudiante:** Valeria Acevedo
- **Asignatura:** Desarrollo Frontend II (PFY2202)
- **Semana:** 7
- **Actividad:** Garantizando la calidad en componentes frontend
- **Institución:** Duoc UC

## Descripción

Rumbo Sur es una aplicación web desarrollada con React
para una agencia de viajes, que permite consultar destinos
turísticos de Chile, sus actividades, vuelos y hoteles
disponibles.

Durante la semana 7 se incorporaron pruebas end-to-end
con Cypress, se verificaron las pruebas unitarias existentes,
se mejoró la configuración de ESLint y se actualizaron
dependencias para resolver las vulnerabilidades detectadas.

## Tecnologías utilizadas

- React
- Vite
- JavaScript
- React Router
- REST
- GraphQL
- Mock Service Worker (MSW)
- Jest
- React Testing Library
- Cypress
- ESLint
- Node.js y npm

## Funcionalidades

- Visualización de destinos turísticos.
- Consulta de actividades por destino.
- Navegación mediante React Router.
- Consulta de vuelos y hoteles.
- Visualización de precios y disponibilidad.
- Manejo de estados de carga y error.
- Reintento de solicitudes.
- Caché temporal de consultas.
- Deduplicación y cancelación de solicitudes.
- Simulación de servicios REST y GraphQL mediante MSW.

## Instalación y ejecución

Se utilizó Node.js 24.19.0 durante el desarrollo.

Instalar las dependencias:

```bash
npm ci
```

Verificar la instalación de Cypress:

```bash
npx cypress install
npx cypress verify
```

Iniciar la aplicación:

```bash
npm run dev
```

Dirección local:

http://localhost:5173/pruebas-e2e-valeria-acevedo-PFY2202/

## Pruebas unitarias

Las pruebas unitarias fueron desarrolladas utilizando Jest
y React Testing Library, junto con MSW para simular las
respuestas de las integraciones con el backend.

Ejecutar las pruebas:

```bash
npm test -- --watchAll=false
```

Ejecutar las pruebas con cobertura:

```bash
npm run test:coverage -- --watchAll=false
```

### Resultados

- Suites aprobadas: 6 de 6.
- Pruebas aprobadas: 27 de 27.
- Pruebas fallidas: 0.

### Cobertura del código

| Indicador | Cobertura obtenida |
|---|---:|
| Sentencias (Statements) | 93,67 % |
| Funciones (Functions) | 94,44 % |
| Líneas (Lines) | 95,97 % |
| Ramas (Branches) | 80,21 % |

Se supera el 90 % de cobertura en sentencias, funciones
y líneas, cumpliendo el objetivo establecido en la pauta
de evaluación.

El informe HTML de cobertura se genera en:

`coverage/lcov-report/index.html`

## Pruebas end-to-end (E2E)

Se configuró Cypress para validar los principales flujos
de navegación e interacción de la aplicación.

| Prueba | Descripción | Resultado |
|---|---|---|
| E2E 01 | Visualización de destinos turísticos y actividades | Aprobada |
| E2E 02 | Navegación al detalle de un destino y regreso al listado | Aprobada |
| E2E 03 | Consulta de vuelos, hoteles, precios y disponibilidad | Aprobada |
| E2E 04 | Manejo de errores del servidor y recuperación mediante reintento | Aprobada |

La cuarta prueba utiliza MSW y sessionStorage para simular
un error HTTP 500 por única vez, comprobar el mensaje
de error y verificar la recuperación de la aplicación.

### Ejecución de Cypress

Mantener la aplicación ejecutándose mediante `npm run dev`
en una terminal independiente.

Abrir la interfaz gráfica:

```bash
npm run test:e2e:open
```

Ejecutar las pruebas desde la terminal:

```bash
npm run test:e2e
```

### Resultados E2E

- Pruebas ejecutadas: 4.
- Pruebas aprobadas: 4.
- Pruebas fallidas: 0.
- Pruebas omitidas: 0.
- Tiempo de ejecución observado: aproximadamente 5 segundos.
- Grabación automática de video habilitada.

## Calidad del código

Se configuró ESLint para reconocer los entornos de React,
Jest y Cypress, manteniendo las reglas de calidad del código.

También se mejoró el manejo de excepciones mediante
la conservación de la causa original de los errores.

Ejecutar el análisis:

```bash
npm run lint
```

Resultado final:

- 0 errores.
- 0 advertencias.

## Seguridad de las dependencias

Durante el desarrollo se detectaron inicialmente
19 vulnerabilidades en las dependencias del proyecto.

Se actualizaron las dependencias indirectas mediante
la configuración `overrides` de npm:

- cross-spawn: 7.1.2
- glob: 15.0.2
- minimatch: 11.0.11

Después de las actualizaciones se ejecutaron nuevamente
las pruebas unitarias, las pruebas E2E, ESLint y la
compilación para comprobar su compatibilidad.

Ejecutar la auditoría:

```bash
npm audit
```

Resultado final de la auditoría:

- 0 vulnerabilidades detectadas.

## Compilación

Para generar la versión de producción:

```bash
npm run build
```

La compilación finaliza correctamente y genera la carpeta
`dist`.

Vite presenta una advertencia relacionada con el tamaño
del archivo JavaScript generado, identificada como una
oportunidad de optimización futura.

## Estructura del proyecto

- `src/components`: componentes reutilizables.
- `src/pages`: páginas de la aplicación.
- `src/hooks`: hooks personalizados.
- `src/services`: servicios REST y GraphQL.
- `src/mocks`: configuración y respuestas simuladas de MSW.
- `src/utils`: funciones utilitarias.
- `src/__tests__`: pruebas unitarias y de integración.
- `cypress/e2e`: pruebas end-to-end.
- `cypress/support`: archivos de soporte de Cypress.
- `public`: recursos públicos.
- `Evidencias/Semana 7`: capturas y video de las verificaciones.

## Evidencias

Las evidencias del desarrollo y ejecución de las pruebas
se encuentran en la carpeta
[Evidencias/Semana 7](Evidencias/Semana%207).

1. Pruebas unitarias y cobertura.
2. ESLint sin errores.
3. E2E: visualización de destinos.
4. E2E: navegación al detalle del destino.
5. E2E: consulta de vuelos y hoteles.
6. E2E: manejo de errores y reintento.
7. Ejecución completa de Cypress.
8. Compilación exitosa.
9. Auditoría de dependencias de producción.
10. Auditoría completa sin vulnerabilidades.
11. Video de ejecución de las pruebas E2E.

## Resultados finales

| Indicador | Resultado |
|---|---|
| Pruebas unitarias | 27/27 aprobadas |
| Pruebas E2E | 4/4 aprobadas |
| Total de pruebas | 31/31 aprobadas |
| Cobertura de sentencias | 93,67 % |
| Cobertura de funciones | 94,44 % |
| Cobertura de líneas | 95,97 % |
| Errores de ESLint | 0 |
| Advertencias de ESLint | 0 |
| Vulnerabilidades detectadas | 0 |
| Compilación | Exitosa |

## Conclusión

La implementación de pruebas unitarias, de integración
y end-to-end permitió verificar el comportamiento de
los componentes y los principales flujos de usuario.

El uso de MSW facilitó la simulación de servicios REST
y GraphQL, incluyendo escenarios de error y recuperación.

La configuración de ESLint y la actualización de
dependencias contribuyeron a mejorar la calidad,
mantenibilidad y seguridad del proyecto.

Los resultados obtenidos demuestran el cumplimiento
de los objetivos técnicos establecidos para la semana 7.

## Autora

Valeria Acevedo – Duoc UC.