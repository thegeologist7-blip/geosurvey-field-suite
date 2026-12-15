# GEOSURVEY FIELD SUITE

**Digital Geological Field Notebook**  
Libreta digital para levantamiento geológico de campo.

GEOSURVEY FIELD SUITE es una aplicación web orientada al registro sistemático de estaciones y observaciones geológicas. Su diseño contempla la captura de información de afloramientos, litologías, estructuras geológicas y aspectos geodinámicos, con herramientas de ubicación y exportación de información espacial.

> **Estado del repositorio:** estructura inicial de publicación. El archivo fuente principal de la aplicación (`index.html`) debe incorporarse y probarse antes de publicar una versión funcional. Esta distribución inicial no contiene todavía el código ejecutable de la libreta.

## Características previstas / descritas

- Registro e identificación de estaciones de campo.
- Captura de coordenadas y conversión a UTM WGS 84.
- Registro fotográfico de afloramientos.
- Caracterización geométrica y litológica.
- Registro de estructuras geológicas y sus orientaciones.
- Registro de observaciones geodinámicas.
- Almacenamiento local en el navegador.
- Exportación de registros en CSV y GeoJSON.

La disponibilidad y el alcance exacto de cada función deben verificarse con la versión fuente que se incorpore al repositorio.

## Tecnologías

- HTML5
- CSS3
- JavaScript
- Geolocation API del navegador
- Almacenamiento local del navegador (`localStorage`)
- CSV y GeoJSON
- Preparación PWA: manifiesto e integración de Service Worker (pendiente de probar con la aplicación integrada)

## Inicio rápido

Cuando se incorpore `index.html`:

1. Descarga o clona este repositorio.
2. Abre `index.html` en un navegador moderno para uso local.
3. Para utilizar geolocalización, publica la aplicación en un contexto seguro (HTTPS) y concede el permiso de ubicación.
4. Prueba la captura, guardado y exportación con datos de ejemplo antes de usarla en campañas de campo.

```bash
git clone https://github.com/USUARIO/geosurvey-field-suite.git
cd geosurvey-field-suite
```

## Estructura

```text
geosurvey-field-suite/
├── index.html                 # Aplicación; pendiente de incorporar
├── manifest.json              # Configuración PWA
├── sw.js                      # Service Worker
├── README.md
├── CHANGELOG.md
├── .gitignore
├── assets/
│   ├── icon-512.png
│   ├── favicon.png
│   └── screenshots/
├── docs/
│   ├── user-guide.md
│   ├── installation.md
│   └── data-structure.md
└── examples/
    └── sample-data.geojson
```

## Consideraciones técnicas importantes

- Las coordenadas UTM deben conservar zona, hemisferio y datum; no se debe asumir una única zona para todos los proyectos.
- La precisión GNSS depende del dispositivo, condiciones de observación y disponibilidad de señal. La ubicación del teléfono no sustituye un levantamiento GNSS de precisión.
- La altitud GNSS puede presentar incertidumbre significativa.
- El almacenamiento local del navegador no equivale a una copia de seguridad. Exporta periódicamente los datos.
- Antes de una campaña real, verifica que las fotografías y todos los campos de cada estación se conserven al guardar y recuperar registros.
- Comprueba que las exportaciones CSV y GeoJSON incluyan todas las litologías, estructuras y atributos que requiere el flujo de trabajo.
- La referencia al estándar/catálogos IIGE debe entenderse como referencia de diseño. No se declara certificación ni conformidad oficial hasta completar una revisión documental y pruebas de validación.

## Validación antes de la primera versión pública

- [ ] Incorporar el código fuente definitivo en `index.html`.
- [ ] Probar creación, edición, recuperación y eliminación de estaciones.
- [ ] Probar coordenadas en distintas zonas UTM y hemisferios.
- [ ] Verificar persistencia de fotografías y registros.
- [ ] Verificar exportaciones CSV y GeoJSON con múltiples litologías y estructuras.
- [ ] Probar en escritorio, Android y iOS.
- [ ] Añadir capturas reales de la aplicación en `assets/screenshots/`.
- [ ] Definir la licencia del proyecto.

## Autoría

Desarrollado por **Byron Bravo**.

## Licencia

No se ha incluido una licencia de código abierto en esta versión inicial. Todos los derechos sobre el código permanecen reservados a su titular hasta que se incorpore una licencia expresa. La visibilidad pública de un repositorio no concede por sí sola permisos de reutilización.
