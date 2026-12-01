# BeFi Facility Services AG – Website

Website der BeFi Facility Services AG, Winterthur. React, TypeScript, Vite und Tailwind CSS.

Das Repository enthält zwei Stände:

| Stand | Einstieg | Quellcode | Build-Ausgabe |
| --- | --- | --- | --- |
| Aktuelle Website | `index.v2.html` | `src/v2/` | `dist-v2/` |
| Frühere Website | `index.html` | `src/pages/`, `src/components/` | `dist/` |

## Entwicklung

```sh
npm install
npm run dev:v2      # aktuelle Website auf http://localhost:8081
npm run build:v2    # Build nach dist-v2/
```

`npm run dev` und `npm run build` gelten für die frühere Website.

## Aufbau der aktuellen Website

- `src/v2/data/befi.ts`: alle Inhalte (Firmenangaben, Dienstleistungen, Stellen, Fragen und Antworten). Texte werden hier geändert, nicht in den Seiten.
- `src/v2/components/primitives.tsx`: Schriftgrössen, Buttons, Abschnitte, Listen.
- `src/v2/pages/`: eine Datei pro Seite.
- `src/v2/styles.css` und `tailwind.v2.config.ts`: Farben und Schrift. Die Schrift IBM Plex Sans liegt in `public/fonts/` und wird nicht von einem fremden Server geladen.
- `public/images/`: Fotos und Logo.

## Deployment

`npm run build:v2` erzeugt in `dist-v2/` eine statische Website mit `index.html` und einer `vercel.json`, die alle Pfade auf `index.html` umleitet. Dieser Ordner wird auf Vercel deployt:

```sh
npm run build:v2
vercel deploy dist-v2 --prod
```

## Offene Punkte

- Das Anfrageformular hat noch keinen Mailversand. Beim Absenden öffnet es das E-Mail-Programm des Besuchers mit der vorbereiteten Nachricht (`src/v2/components/EnquiryForm.tsx`).
- Eine Datenschutzerklärung fehlt.
