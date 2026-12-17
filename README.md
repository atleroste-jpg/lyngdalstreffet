# Lyngdalstreffet – registreringsapp

En app for mobilen som registrerer motorsykler som ankommer treffet. Den virker uten nett etter at den er åpnet én gang.

## Hva appen kan

- **Registrer**: fornavn, etternavn, MC-klubb, km kjørt til treffet, merke og modell. Under «Flere felt» kan du også fylle inn årsmodell, poststed, land, NMCU-medlem og passasjer (samme felt som i Access-databasen fra 2025).
- Klubber, merker og modeller du har skrevet før blir foreslått, så det går fort og stavingen blir lik.
- **Deltakere**: søk, filtrer på klubb eller merke, sorter på fornavn, etternavn, klubb, km, merke eller ankomsttid, og grupper på klubb, merke, motorsykkel, forbokstav, km-intervall eller land. Trykk på en deltaker for å endre eller slette.
- **Statistikk**: kilometerteller for totalt antall km, de 10 som har kjørt lengst (gull, sølv og bronse), og fordeling per klubb, merke og km.
- **Data**: last ned CSV som åpnes i Excel, ta sikkerhetskopi, importer fra en annen telefon, eller nullstill før neste år.

## Viktig å vite

- Dataene lagres **bare på telefonen** som brukes. Ta sikkerhetskopi eller CSV jevnlig under treffet (fanen «Data»).
- Bruker dere flere telefoner, kan hver telefon eksportere en sikkerhetskopi, og så importeres alle filene på én telefon. Like registreringer hoppes over.

## Slik får du appen på mobilen

Appen må ligge på en nettadresse (https) **én gang**, slik at telefonen kan laste den ned. Etter det virker den uten nett.

### 1. Legg filene på nett (gratis)

**Enklest: Netlify Drop**
1. Gå til https://app.netlify.com/drop på PC-en.
2. Lag en gratis konto hvis den spør.
3. Dra hele mappen **Lyngdalstreffet-app** inn i vinduet.
4. Du får en adresse, f.eks. `https://noe-tilfeldig.netlify.app`. Den kan endres til f.eks. `lyngdalstreffet.netlify.app` under «Site settings».

**Alternativ: GitHub Pages** – Claude kan sette dette opp for deg hvis du kobler til GitHub.

### 2. Installer på telefonen

**iPhone** (må bruke Safari):
1. Åpne adressen i Safari.
2. Trykk på Del-knappen (firkant med pil opp).
3. Velg **«Legg til på Hjem-skjerm»**.

**Android** (Chrome):
1. Åpne adressen i Chrome.
2. Trykk på de tre prikkene oppe til høyre.
3. Velg **«Installer app»** eller **«Legg til på startskjermen»**.

Appen får klubblogoen som ikon og åpnes i fullskjerm. Åpne den én gang mens du har nett, så er den klar til bruk uten dekning på treffet.

## Filene

| Fil | Hva |
|---|---|
| `index.html` | Selve appen |
| `sw.js` | Gjør at appen virker offline |
| `manifest.json` | Navn og ikon når appen installeres |
| `logo.png`, `icons/` | Klubblogoen |
| `fonts/` | Skrifttypene Orbitron og Rajdhani (fri lisens) |

Endrer du filene senere, øk tallet i `CACHE = 'lyngdalstreffet-v1'` øverst i `sw.js`, så henter telefonene den nye versjonen.
