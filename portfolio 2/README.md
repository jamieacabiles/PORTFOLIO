# Portfolio – Jamie Ann Cabiles

## Åbn projektet
Pak ZIP-filen ud. Åbn mappen portfolio i PhpStorm, og åbn index.html i browseren. Projektet har ingen installation eller build-proces. De fem HTML-filer ligger i samme mappe, og fælles styling og funktionalitet findes i css/style.css og js/script.js.

## Status – første implementering, ikke afsluttet
Alle fem sider er kodet ud fra de ti desktop- og mobilframes. Der er anvendt statiske HTML-filer, CSS Grid til layout og grundlæggende JavaScript til menuer, projektkarrusel, uddannelsestidslinje og enhedsvælger. Kontaktformularen er med vilje ikke-afsendende efter ønske; ingen mailto-link eller backend.

Figma er visuel kilde. De fem farver er #400A1A, #F7F6F2, #000000, #8598B1 og #402A1D. Uddannelsestidslinjen viser ét kort ad gangen på desktop og alle kort på mobil. Breakpointet er foreløbigt 700 px med enkelte tilpasninger ved 1000 px; det skal bekræftes i browser.

### Det, der endnu mangler
- Originale 14 videoer kan ikke eksporteres som video via den anvendte Figma-integration. Der er i stedet foreløbigt brugt de faktiske, isolerede stillbilleder fra videolagene; ingen stockbilleder eller nye projektvisualer. Videoafspilningen er derfor ikke færdig.
- WindSong er bevaret visuelt i navnet Cabiles via Figma-eksport af selve tekstlaget, og Pixelify Sans i Craftleaf-overskriften på samme måde. Playfair (ikke Playfair Display) var ikke tilgængelig som lokal fontfil. Playfair Display er midlertidigt anvendt til navigation/knapper, og enkelte vægte af DM Sans/Playfair Display er midlertidigt nærmeste lokale vægt. Tilføj de originale fontfiler for præcis typografi.
- Browseren kunne ikke startes i arbejdsmiljøet. Der er derfor ikke foretaget en reel browserbaseret sammenligning af HTML-siderne med de ti Figma-frames. Visuel overensstemmelse, mobilinteraktioner, animationstempo, fokus, kontrast, beskæringer og layout er endnu ikke endeligt godkendt. Ingen påstand om pixelperfektion.
- Ingen brugertest er udført. Brugeren skal selv teste med en relevant bruger.
- Ingen ændringer er publiceret, committet eller pushet til GitHub.

## Kodens struktur og faglig forklaring
HTML er semantisk: header, nav, main, section, article, figure, figcaption, footer, links og knapper. CSS Grid bruges til kolonner på desktop, hvor media queries ændrer layoutet til én kolonne på mobil. CSS-variabler samler de fem centrale farver. JavaScript bruges til kun menuer, karrusel, tidslinje, enhedsvælger og at forhindre afsendelse af formularen. Koden er selvstændig og kan vises direkte fra filsystem eller webhotel.

## Videofiler, som skal tilføjes i en næste revision
Navnene her er forslag til lokal placering. Anvend de rigtige kildevideoer, ikke genererede erstatninger.
| Projekt | Sektion | Enhed | Nuværende stillbillede |
|---|---|---|---|
| Second Set | Målgruppe og formål | Desktop | video-161-1231.png |
| Second Set | Min rolle | Desktop | video-180-172.png |
| Second Set | Processen | Desktop | video-161-1236.png |
| Second Set | Resultatet | Desktop | video-180-176.png |
| Craftleaf | Målgruppe og formål | Desktop | video-303-653.png |
| Craftleaf | Målgruppe og formål | Mobil | video-303-686.png |
| Craftleaf | Min rolle | Desktop | video-303-734.png |
| Craftleaf | Min rolle | Mobil | video-303-767.png |
| Craftleaf | Processen | Desktop | video-303-815.png |
| Craftleaf | Processen | Mobil | video-303-848.png |
| Craftleaf | Resultatet | Desktop | video-303-896.png |
| Craftleaf | Resultatet | Mobil | video-303-929.png |
| Horror Drive Thru | Resultatet | Desktop | video-279-1012.png |
| Horror Drive Thru | Resultatet | Mobil | video-279-1021.png |

## Kvalitetstjek
- Alle fem HTML-filer findes og kan parses.
- Kontrolleret unikke ID'er, ét h1 pr. side, relative lokale filreferencer og ankre for alle fem sider. Ingen manglende filstier fundet.
- PNG-filer refereret direkte fra HTML er kontrolleret for læsbarhed; CSS-billedstier kontrolleret.
- JavaScript er syntakskontrolleret med node --check; Node er ikke et runtime-krav.
- Ingen mailto-links.
- Browserforsøg mislykkedes, fordi Chromium-programfilen manglede. Funktionalitet er ikke testet i en kørende browser.
- Ingen data eller testresultater er opdigtet.

## AI-brug
AI blev anvendt til at udtrække Figma-designoplysninger, kildeindhold, komponenter og layout, omsætte dette til HTML/CSS/JavaScript og foretage de beskrevne statiske kontroller. Originale billeder blev hentet fra Figma, lokale OFL-fontfiler blev anvendt og deres licenser vedlagt. Der er foretaget tekniske valg om CSS Grid, breakpoints, billedplacering og interaktioner, som fortsat skal kontrolleres visuelt.
