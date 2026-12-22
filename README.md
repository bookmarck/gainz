# GAINZ

Een eigen app om krachttraining per set te loggen: oefeningen per spiergroep en locatie, records, de laatste keer, een grafiek per oefening, weekvolume per spiergroep en InBody-metingen.

GAINZ werkt **offline**. Na één keer openen met internet staat de app op je telefoon.

## Hoe het in elkaar zit

| Wat | Waar | Zichtbaar voor |
|---|---|---|
| De app (`index.html`, `sw.js`, `icons/`, `fonts/`, …) | repository `gainz` | iedereen |
| Je logboek | je telefoon | jou |
| Kopie van je logboek | repository `gainz-data` | alleen jou (privé) |

Je logt altijd op je telefoon. Zodra er internet is, stuurt de app je logboek naar `gainz-data`. GitHub bewaart elke eerdere versie.

## Deel 1: de app online zetten

1. Maak een gratis account op [github.com](https://github.com) en bevestig je e-mailadres.
2. **+** (rechtsboven) → **New repository**. Naam `gainz`, **Public** → **Create repository**.
3. Klik op **uploading an existing file** en sleep de *inhoud* van deze map erin, met de mappen `fonts` en `icons` erbij → **Commit changes**.
4. **Settings** → **Pages** → *Source*: **Deploy from a branch** → branch **main**, map **/ (root)** → **Save**.
5. Na een paar minuten staat de app op `https://<gebruikersnaam>.github.io/gainz/`.

## Deel 2: op je iPhone

1. Open dat adres in **Safari** → deelknop → **Zet op beginscherm**.
2. Open GAINZ **via het icoon** en kies daar je backup. Safari en het icoon hebben elk hun eigen opslag.
3. Sluit de app en open hem opnieuw. In het tabblad Data moet bij *Offline klaar* **ja** staan.

## Deel 3: de automatische backup

1. Maak op GitHub nog een repository: naam `gainz-data`, en nu **Private**.
2. Maak de sleutel: profielfoto → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
   - *Expiration*: een datum ruim na je reis. Zonder einddatum mag ook, maar een datum is veiliger.
   - *Repository access*: **Only select repositories** → alleen `gainz-data`.
   - *Permissions* → *Repository permissions* → **Contents: Read and write**. Verder niets.
3. Kopieer de sleutel (hij begint met `github_pat_`). GitHub toont hem maar één keer.
4. In GAINZ: **Data** → vul `<gebruikersnaam>/gainz-data` en de sleutel in → **Koppelen**.

Rechtsboven in de app staat daarna **Bewaard**, of **Wacht op internet** als je offline bent.

De sleutel staat alleen op je telefoon en kan alleen bij `gainz-data`. Telefoon kwijt? Verwijder de sleutel op GitHub, op dezelfde plek als waar je hem maakte. Zet geen andere websites online onder hetzelfde GitHub-account zonder erbij stil te staan: pagina's op `<gebruikersnaam>.github.io` delen hun opslag en kunnen bij elkaars gegevens.

## Je data op je laptop

Open `gainz-data` op github.com:
- `gainz-sessies.csv`: één regel per oefening per dag, ook te openen in Excel.
- `gainz-data.json`: het volledige logboek, ook te gebruiken als backup.
- **History**: elke eerdere versie.

## Nieuwe telefoon

Zet de app op je beginscherm (deel 2), kies op het welkomstscherm **Haal je logboek van GitHub** en vul repository en sleutel in. De app overschrijft nooit een vol logboek met een leeg: staat er op GitHub iets dat je telefoon niet heeft, dan vraagt hij eerst wat je wilt.

## Zo raak je je data kwijt (en hoe je dat voorkomt)

- **Het icoon verwijderen** wist het logboek op je telefoon. Kijk eerst of er rechtsboven **Bewaard** staat.
- **Je gebruikersnaam of de naam van `gainz` wijzigen** geeft de app een nieuw adres, en dus een lege opslag. Haal je logboek daar opnieuw van GitHub.
- **Zet nooit een backup in `gainz`.** Die repository is openbaar.
- **Upload geen nieuwe versie vlak voor of tijdens een reis.** Een fout herstellen kan alleen met internet.
- **Test het terugzetten één keer**, vóór je erop moet vertrouwen.

## Een nieuwe versie maken

1. Vraag Claude om de wijziging en geef hem `index.html` of de link naar de repository.
2. GitHub, repository `gainz` → **Add file** → **Upload files** → **Commit changes**. Een bestand met dezelfde naam wordt vervangen.
3. Open de app met internet. Hij meldt **Nieuwe versie klaar → Herladen**.

Pas `CACHE` in `sw.js` alleen aan als je een bestand toevoegt, hernoemt of weghaalt, en werk dan ook de lijst `SHELL` bij.

## Licenties

De app valt onder de MIT-licentie (`LICENSE`). De lettertypen Oswald en IBM Plex vallen onder de SIL Open Font License (`fonts/`).
