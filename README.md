# 1 z 10

Teleturniej dla 2–10 osób, każdy na swoim telefonie. Prawie 800 pytań, bez kont i bez reklam.
Projekt fanowski, niezwiązany z producentem programu.

Gra jest już podłączona do Firebase. Instrukcja poniżej przyda się przy zakładaniu własnej kopii.

## Podłączenie Firebase (plan Spark, bez karty)

1. Wejdź na <https://console.firebase.google.com> i utwórz **nowy** projekt, osobny od „Zgadnij piosenkę”. Analytics można wyłączyć.
2. **Authentication** → **Rozpocznij** → **Metoda logowania** → włącz **Anonimowe**.
3. **Realtime Database** (nie Firestore) → **Utwórz bazę** → region Belgia (`europe-west1`) → **tryb zablokowany**.
4. W bazie otwórz zakładkę **Reguły**, wklej całą zawartość pliku [`database.rules.json`](database.rules.json) i kliknij **Opublikuj**.
5. **Ustawienia projektu** (zębatka) → **Twoje aplikacje** → ikona `</>` → podaj nazwę, bez Hostingu. Skopiuj obiekt `firebaseConfig`.
6. Wklej go w [`firebase-config.js`](firebase-config.js) w miejsce obecnego. Musi zawierać pole `databaseURL`.

Klucz `apiKey` w tym pliku jest z założenia jawny. Dostępu do bazy pilnują reguły.

## Strona

**Settings → Pages → Deploy from a branch → `main` / `(root)`**. Adres: `https://kapedro-a11y.github.io/jeden-z-dziesieciu/`.

## Pytania

Są w [`questions.js`](questions.js), po jednym w wierszu: `pytanie|odpowiedź|inna uznawana odpowiedź`.
Znak `~` przed odpowiedzią oznacza osobę, przy której wystarczy nazwisko.
Błędy zgłoszone w grze trafiają do gałęzi `reports` w bazie (widać je w konsoli Firebase).

## Pliki

| Plik | Rola |
|---|---|
| `engine.js` | zasady gry |
| `match.js` | sprawdzanie odpowiedzi |
| `net.js` | pokoje w Firebase i boty |
| `app.js`, `style.css` | ekrany |
| `firebase-sdk.js` | dołączona biblioteka Firebase (Apache 2.0) |

Testy: `npm test`.
