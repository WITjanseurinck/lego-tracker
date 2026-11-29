# buildthatset: LEGO-prijsvergelijker (BE)

Astro-site (statisch), volgens de standaard voor de affiliate-sites (zie het projectdocument "Affiliate websites, standaard tech-stack"). Gebouwd door nginx geserveerd.

## Data
- `data/products.json`: bol-prijzen per set (verversd door `scripts/refresh-bol.mjs`)
- `data/amazon.json`: Amazon-prijzen per set. `scripts/refresh-amazon.mjs` ververst ze via de Amazon Creators API (draait in `prijsronde.sh`, vraagt `BUILDTHATSET_AMAZON_CLIENT_ID` en `BUILDTHATSET_AMAZON_CLIENT_SECRET` in ops-prijsronde; zonder sleutels slaat de stap zichzelf over)
- `data/history.json`: prijsverloop per set, `{ "<set>": [ { "d": "JJJJ-MM-DD", "p": 32.7 } ] }`, een punt per wijziging
- `src/data/`: catalogus (`lego-catalog.json`), teksten (`descriptions.json`) en onderwerpregels (`topic-*.json`)

## Prijzen verversen
`npm run refresh:bol` (env `BOL_CLIENT_ID`, `BOL_CLIENT_SECRET`, `BOL_SITE_ID`). Het script werkt `products.json` en `history.json` bij; de gedeelde `ops-prijsronde` commit en pusht, waarna Coolify bouwt. Test met `--probe`.

## Standaard controleren
`npm run check:standard` controleert mappen, scripts, Dockerfile en variabelenamen tegen de standaard. Draai het voor elke merge naar `main`. Met `--strict` tellen ook de waarschuwingen als fout. Het script is identiek in alle vijf de repo's: pas het hier aan en kopieer het daarna naar de andere vier.

## Opstarten
`npm install && npm run dev`. Deelbeelden (`/og/*.png`) en 404-pagina's komen bij de build. Op de VPS: Dockerfile als build pack in Coolify, poort 80, build variables `SITE_URL`, `GTM_ID`, `NOINDEX`, `AMAZON_TAG_BE`.
