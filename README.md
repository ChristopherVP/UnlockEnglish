# UnlockEnglish

Curso de inglés por niveles y temas. Cada tema desbloquea el siguiente. Hecho con HTML, CSS y JavaScript sin librerías.

## Ejecutar
Abre `index.html` con doble clic (Chrome o Edge). No necesita servidor.

## Pruebas
`npm test` (Node 18 o superior).

## Estructura
- `src/backend`: reglas, repositorios y servicios (corre en el navegador; no hay servidor).
- `src/frontend`: pantallas, tareas y voz.
- `src/content`: niveles y temas.

## Regla para avanzar
Hay que hacer Completar, Verdadero o falso, Opción múltiple, Encontrar el error y Listening, con promedio mínimo de 70. Hablar es opcional.

## Agregar un tema
Crea un archivo en `src/content/levels/a1/topics`, agrega las palabras nuevas a `src/content/dictionary.js` y su `<script>` en `index.html` antes de `createTopic.js`.

## Limitaciones
El login y el progreso se guardan en el navegador (`localStorage`). No es seguridad real: hará falta un servidor.
