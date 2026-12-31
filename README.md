# Testning

## E2E-testning med Playwright

Jag har installerat Playwright för att automatisera tester av min portfolio.

Jag har skapat 9 E2E-tester som kontrollerar:

- Att startsidan laddas korrekt.
- Att samtliga projekt visas.
- Att projekt kan filtreras med React och TypeScript.
- Att flera filter kan kombineras.
- Att filtreringen kan återställas.
- Att användaren kan öppna ett projekt.
- Att ogiltiga projektsidor hanteras korrekt.

**Testresultat:** 9 av 9 tester godkändes i Chromium.

Testerna kontrollerar både positiva och negativa användarscenarier.

![Resultat-TEST(9)](image.png)

![bug.spec.ts](image-1.png)

## Buggrättning med Playwright

Under testningen upptäckte jag ett problem med navigeringen tillbaka till projektsektionen från en ogiltig projektsida.

**Problem:**
När användaren klickade på "Tillbaka till projekten" kom användaren till startsidan, men sidan scrollade inte automatiskt ner till projektsektionen.

**Orsak:**
Det fanns två HTML-element med samma ID (`projects`). Dessutom behövde ankarnavigeringen hanteras efter att React hade renderat startsidan.

**Åtgärd:**

- Tog bort det duplicerade ID:t från Projects-komponenten.
- Lade till en useEffect i Home-komponenten som scrollar till projektsektionen när URL:en innehåller `#projects`.

**Testresultat:**

- Före åtgärd: Playwright-testet misslyckades (rött).
- Efter åtgärd: Playwright-testet godkändes (grönt).

## Kvalitetssäkring

Jag har använt två kvalitetssäkringstekniker i projektet:

**ESLint**
- Används för att kontrollera kodkvalitet och identifiera potentiella problem.
- Körs med kommandot `npm run lint`.
- ESLint kördes utan rapporterade fel eller varningar.

**Prettier**
- Används för att formatera koden och skapa en konsekvent kodstruktur.
- Installerades som ett utvecklingsberoende.
- Körs med kommandot `npm run format`.

## AI-användning och granskning

Jag har använt ChatGPT som ett AI-verktyg under utvecklingen och testningen av min portfolio.

**Vad AI hjälpte till med:**

- Föreslog E2E-testfall för startsidan, projektsektionen och filtreringsfunktionen.
- Hjälpte till att analysera felmeddelanden från Playwright.
- Identifierade problemet med duplicerade HTML-ID:n i projektsektionen.
- Föreslog en lösning med React useEffect för att hantera scrollningen tillbaka till projektsektionen.

**Min granskning av AI:s förslag:**

Jag granskade förslagen och anpassade testkoden efter min befintliga projektstruktur och mina komponenter.

Jag behövde även kontrollera Playwrights felmeddelanden och justera koden när de första testförsöken misslyckades.

Efter ändringarna körde jag testerna igen för att kontrollera att lösningarna fungerade.

**Resultat:**

AI användes som ett stöd i utvecklingsarbetet, men jag granskade och testade förslagen innan jag behöll ändringarna i projektet.


## Reflektion

### Komponentarkitektur och state

Jag har byggt min portfolio med React och TypeScript, med Vite som utvecklingsmiljö och SCSS för styling. Jag har delat upp sidan i mindre, återanvändbara komponenter utifrån deras funktion, exempelvis Hero, About, Projects och Contact. Projektkorten och projektfiltreringen har egna komponenter, vilket gör koden mer strukturerad och enklare att underhålla. Jag har även separerat projektinformationen från presentationen genom att samla den i en egen datafil.

Jag har använt React state där det behövs för att hantera interaktivitet. Exempelvis används state för projektfiltreringen och för kontaktformulärets fält, validering och återkoppling till användaren. React Router används för navigering till separata detaljsidor för projekten. Jag valde dessa tekniker eftersom de passade projektets omfattning och gav mig möjlighet att bygga en responsiv och interaktiv webbplats.

### Vad jag skulle göra annorlunda

Jag är nöjd med mina teknikval och resultatet, särskilt med tanke på att projektet genomfördes under två veckor. Jag tycker att designen och strukturen fungerar bra tillsammans och att jag lyckats skapa en portfolio som känns genomarbetad och personlig. I stället för att göra om några större delar skulle jag vilja fortsätta utveckla projektet med tiden, testa det ytterligare och förfina detaljer utifrån erfarenheter och feedback.

### Användning av AI

Jag har använt AI-verktyg som stöd under utvecklingen. Dels har jag använt AI för att skapa bilder till projektet, dels som ett pedagogiskt stöd när jag stött på nya tekniker eller problem. Jag har exempelvis använt AI för att förstå hur olika lösningar fungerar, felsöka och lära mig nya saker längs vägen. Målet har varit att förstå lösningarna och kunna använda dem i mitt eget projekt, snarare än att enbart kopiera färdig kod.

### Figma prototyp

![Startsida](./src/assets/pictures/readme-pics/Startsida-figma.png)
![Startsida-mobil](./src/assets/pictures/readme-pics/Mobil-figma.png)
![Produkt-figma](./src/assets/pictures/readme-pics/produkt-figma.png)
![Produkt-figma-mobil](./src/assets/pictures/readme-pics/produkt-mobil-figma.png)
