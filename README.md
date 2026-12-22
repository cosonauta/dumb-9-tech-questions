# Dumb-9 Tech

Seven mix-and-match technology trivia catalogs in English and Spanish.
Each language has 200 cards with ten options per card. Choose one subject
or combine several without repeating cards.

Try identifying a file from its first bytes, matching an outage to the
company that reported it, or naming a CSS color from its hex code. The
English and Spanish editions use the same card and option order. See
[answer notes and references](SOURCES.md) for scoring conventions.

## Play

In Dumb-9, open **Catalogs → Catalog repositories**, paste the URL below
and select **Add repository**.

```text
https://github.com/cosonauta/dumb-9-tech-questions
```

Start a new game, pick English or Spanish, then search for **Dumb-9 Tech**.
Try **List view** for longer code snippets. Use **Refresh** in the repository
settings to pick up new editions.

## Jugar en español

En Dumb-9, abre **Catalogs → Catalog repositories**, pega la URL anterior
y pulsa **Add repository**. Elige **Español** al iniciar una partida y
combina los temas que quieras. Para leer código, prueba **List view**.

Puedes reconocer un archivo por sus primeros bytes, identificar una empresa
por la caída que sufrió o adivinar un color CSS por su código hexadecimal.
Las dos ediciones siguen el mismo orden de tarjetas y opciones. Consulta
las [notas y fuentes en inglés](SOURCES.md) para resolver dudas.

## Catalogs · Catálogos

| English | Español | Cards per language |
|---|---|---:|
| [Tech Fundamentals](generic/en.json) | [Fundamentos de tecnología](generic/es.json) | 15 |
| [SRE & Observability](sre/en.json) | [SRE y observabilidad](sre/es.json) | 40 |
| [Software Development](dev/en.json) | [Desarrollo de software](dev/es.json) | 32 |
| [Backend & Databases](backend/en.json) | [Backend y bases de datos](backend/es.json) | 41 |
| [Frontend & Web](frontend/en.json) | [Frontend y web](frontend/es.json) | 10 |
| [AI & Machine Learning](ai/en.json) | [IA y aprendizaje automático](ai/es.json) | 21 |
| [Cloud & Infrastructure](cloud/en.json) | [Nube e infraestructura](cloud/es.json) | 41 |

## Add a catalog

Create a lowercase folder like `mobile/`. Follow the existing `en.json` or
`es.json` structure. Each edition has `schemaVersion: 1`, a localized name,
a language matching its filename, and a nonempty `questions` array.
Keep existing IDs when editing; use a fresh ULID for every new card or translation.
Use one question (100 characters maximum), ten distinct options (55 each)
and answers (32 each for text). Add a `metadata.json` for localized search tags
and an optional self-contained SVG icon.

Run `node build-index.mjs` from the repository root with Node.js 24+
to check IDs, filenames and item counts and regenerate [index.json](index.json).
Commit the index with your edits. Check answers and preview both views before publishing.

Logo rounds include [Simple Icons v13.21.0](https://github.com/simple-icons/simple-icons/tree/13.21.0)
(CC0-1.0). Brand names and logos belong to their respective owners.
