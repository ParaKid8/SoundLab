# SoundLab Panoramica Generale

SoundLab è la web app che ho realizzato per il progetto finale dell'esame di Web Development (Epicode). Parla di musica: si possono suonare un pianoforte e un drum pad, giocare a due minigiochi sull'orecchio musicale e tenere in ordine una collezione di vinili e CD.

Ho scelto la musica perché è una tra le mie passioni principali e volevo un tema che mi permettesse di divertirmi e "imparando" a gestire DOM, JS, design (CSS) e struttura (HTML)

Il seguente documento serve per spiegare la realizzazione, come funziona e il perchè sono state effettuate certe scelte.

**Autore:** Antonio Ottolini, s00048124@epicode.edu.mt

## Indice

1. [Come avviarla](#come-avviarla)
2. [Come funziona](#come-funziona)
3. [Le pagine](#le-pagine)
4. [Funzionalità](#funzionalità)
5. [Come ho rispettato le regole dell'esame](#come-ho-rispettato-le-regole-dellesame)
6. [Scelte tecniche](#scelte-tecniche)
7. [Struttura del progetto](#struttura-del-progetto)
8. [Limiti e cose che cambierei](#limiti-e-cose-che-cambierei)
9. [Strumenti usati](#strumenti-usati)

## Come avviarla

1. Scompatta lo zip.
2. Apri `index.html` con un browser (Chrome, Firefox o Edge). In alternativa apri la cartella con Visual Studio Code e usa l'estensione Live Server.
3. La ricerca online degli album richiede internet, poichè si collega ad una API. Tutto il resto funziona anche offline.

Non serve installare niente: niente Node, niente npm, niente chiavi per le API.

## Come funziona

È una web app fatta solo con HTML, CSS e JavaScript, senza librerie né framework. Ogni pagina ha un suo file JavaScript che seleziona gli elementi, ascolta gli eventi dell'utente e modifica il DOM. In comune a tutte le pagine c'è `common.js`, che gestisce il menu, il login e il salvataggio dei dati.
Questa scelta di dividere ogni file è stata fatta con l'unico scopo di organizzare il codice in modo più pulito e leggibile, garantendo anche una gerarchia dei file.

### Login facoltativo

Il login non è obbligatorio: nessuna pagina è bloccata e da ospite si può usare tutto, compresi i minigiochi e il profilo. Il login è simulato, cioè non esiste un server e le credenziali non vengono controllate. Serve a due cose:

- cambiare l'interfaccia quando l'utente è "connesso" (nome nel menu, benvenuto nella home, pagina profilo con i suoi dati);
- tenere separati i dati di ogni utente.

Nel form di accesso chiedo username, email, password, data di nascita, sesso (con l'opzione "Preferisco non indicarlo") e l'accettazione della privacy policy. La password non viene mai salvata né stampata in console.
Questa scelta è stata fatta per simulare la maggior parte dei form presenti su internet oggi

### Salvataggio dei dati

I dati stanno nel `localStorage` del browser, convertiti in JSON. Le chiavi contengono lo username, per esempio:

- `soundlabUser` per l'utente connesso;
- `soundlabCollection_mario` per la collezione di "mario";
- `soundlabScores_mario` per i suoi record nei giochi.

Chi non ha fatto il login usa le chiavi che finiscono con `_guest`. Per questo "guest" e "ospite" non si possono usare come username per evitare conflitti.

### Suoni

I suoni sono 14 file `.wav` nella cartella `audio/`: otto note del pianoforte (Do, Re, Mi, Fa, Sol, La, Si, Do alto) e sei suoni del drum pad. Sono stati generati al computer con la sintesi del suono, quindi non sono registrazioni di strumenti veri. Nel codice li riproduco con `new Audio("audio/nome.wav")`.

### Ricerca online

Per cercare gli album uso l'API di **MusicBrainz** (gratuita, senza chiave) e per le copertine il **Cover Art Archive**. Prima usavo l'API di iTunes, ma il browser bloccava le richieste, quindi l'ho sostituita. MusicBrainz accetta al massimo una richiesta al secondo, per questo il pulsante "Cerca" si disattiva mentre la ricerca è in corso. A volte il servizio non risponde alla prima richiesta di una ricerca nuova, quindi il codice riprova da solo fino a 3 volte prima di mostrare un errore.

## Le pagine

| Pagina         | File              | Cosa fa                                                                                                                                       |
| -------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Home           | `index.html`      | Spiega il progetto, mostra un benvenuto diverso per ospite e utente connesso, un riepilogo dell'attività e le domande frequenti a fisarmonica |
| Accedi         | `login.html`      | Login simulato con validazione completa                                                                                                       |
| Strumenti      | `strumenti.html`  | Pianoforte, drum pad, volume e registro delle note suonate                                                                                    |
| Minigiochi     | `minigiochi.html` | Indovina la nota e Simon musicale                                                                                                             |
| Collezione     | `collezione.html` | Aggiunta a mano, ricerca online, filtri e rimozione dei dischi                                                                                |
| Profilo        | `profilo.html`    | Dati dell'utente, statistiche, azzeramento dei dati                                                                                           |
| Privacy policy | `privacy.html`    | Informativa di esempio, con indice creato dal JavaScript                                                                                      |

## Funzionalità

**Strumenti**

- Pianoforte a 8 tasti e drum pad a 6 riquadri, da suonare con il mouse, con il tocco o con la tastiera (A S D F G H J K per il pianoforte, Z X C V B N per il drum pad).
- Slider del volume con la percentuale e la barra colorata.
- Registro delle ultime 10 note suonate, con il pulsante per svuotarlo.

**Minigiochi**

- _Indovina la nota_: 10 round, a ogni round suona una nota e bisogna scegliere il nome giusto tra 4 pulsanti. Si può riascoltare la nota.
- _Simon musicale_: il gioco suona una sequenza di note, che si allunga a ogni livello, e bisogna ripeterla nell'ordine giusto.
- I record vengono salvati per ogni utente (o per l'ospite) e compaiono nella home e nel profilo.

**Collezione**

- Form per aggiungere un disco (titolo, artista, anno, formato vinile o CD) con validazione. I doppioni non vengono accettati (funzione JS dedicata alla verifica dei duplicati).
- Ricerca online di album per titolo o artista, con copertina. Ogni risultato si può aggiungere come vinile o come CD.
- Card dei dischi con copertina (o un disco disegnato in CSS se la copertina manca o non viene caricata correttamente), badge del formato e pulsante per rimuoverli.
- Filtro per formato e ricerca per testo dentro la collezione, più i contatori dei dischi.

**Profilo**

- Versione ospite e versione utente connesso (iniziale del nome, ultimo accesso, email, data di nascita, sesso).
- Statistiche: dischi in collezione, vinili, CD e record nei due giochi.
- Pulsante per azzerare collezione e punteggi.

## Come ho rispettato le regole dell'esame

| Regola della consegna                            | Come l'ho rispettata                                                                                                                                                                                                       |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Web application, non sito statico                | Ogni pagina reagisce agli input dell'utente e aggiorna l'interfaccia con JavaScript: suoni, giochi, collezione, filtri, login                                                                                              |
| Tema libero, niente cloni                        | Ho scelto un tema musicale con un'idea mia, che non copia nessun servizio esistente                                                                                                                                        |
| HTML5 semantico                                  | Uso `header`, `nav`, `main`, `section`, `article` e `footer`, con un solo `h1` per pagina e le label collegate ai campi                                                                                                    |
| Almeno 4 pagine più il login                     | Ho 5 pagine di contenuto (Home, Strumenti, Minigiochi, Collezione, Profilo), la pagina di login e la privacy policy                                                                                                        |
| Flexbox per il layout                            | Tutti i layout usano Flexbox (menu, card, piano, griglie dei pulsanti, footer). Non ho usato CSS Grid                                                                                                                      |
| Design responsive con media query                | Ci sono media query a 768px e 480px: il menu diventa un pulsante, le colonne si impilano e i tasti si ridimensionano                                                                                                       |
| Colori e tipografia coerenti                     | Una palette di pochi colori definita con variabili CSS in `:root`, i titoli in Georgia e il testo in Arial                                                                                                                 |
| Event listener e modifiche al DOM in ogni pagina | Ogni pagina ha i suoi listener: fisarmonica nella home, form nel login, tasti e tastiera negli strumenti, pulsanti nei giochi, filtri e rimozione nella collezione, azzeramento nel profilo, indice generato nella privacy |
| Menu di navigazione                              | Il menu è presente in ogni pagina, evidenzia la pagina corrente e su schermi piccoli si apre con un pulsante                                                                                                               |
| Messaggi di successo e di errore                 | Una funzione `showMessage` mostra i messaggi in verde o in rosso in login, collezione, ricerca, giochi e profilo                                                                                                           |
| Almeno due form con validazione                  | Ne ho tre: il login (7 campi), l'aggiunta di un disco e la ricerca online. Tutti validati con JavaScript                                                                                                                   |
| Invio simulato dei form                          | Alla conferma i dati vengono stampati in console con `console.log` (la password non viene stampata)                                                                                                                        |
| Login simulato con interfaccia diversa           | Cambiano menu, benvenuto, profilo e intestazioni delle pagine, a seconda che l'utente sia ospite o connesso                                                                                                                |
| Pagina profilo                                   | `profilo.html` mostra i dati, le statistiche e il pulsante per azzerare i dati                                                                                                                                             |
| Fetch API per dati esterni                       | `search.js` usa `fetch` con `async/await` e `try/catch` per chiamare MusicBrainz e mostrare gli album                                                                                                                      |
| Consegna in zip con README                       | Lo zip contiene tutto il necessario per avviare l'app e questo README                                                                                                                                                      |
| _Opzionale:_ animazioni CSS                      | Transizioni su pulsanti, tasti e card, disco che ruota nella home e al passaggio del mouse, indicatore di caricamento, slider del volume                                                                                   |
| _Opzionale:_ metadati SEO                        | In ogni pagina ci sono `description`, `keywords`, `author` e i tag Open Graph, più il favicon, sia in png che in file vettoriale svg                                                                                       |

## Scelte tecniche

- **JavaScript con le tecniche viste nel corso:** selezione e manipolazione del DOM (`querySelector`, `createElement`, `classList`, `textContent`), eventi (`click`, `submit`, `input`, `change`, `keydown`), `preventDefault`, funzioni, array e oggetti, `async/await`, `fetch`, `try/catch`.
- **Cose nuove che ho dovuto studiare:** `localStorage` con `JSON.stringify` e `JSON.parse`, `setTimeout`, la riproduzione audio con `Audio`, le animazioni CSS e i cursori degli slider (che hanno regole diverse per Chrome e Firefox).
- **Sicurezza del testo:** quello che scrive l'utente (titoli, artisti, username) lo inserisco sempre con `textContent`, mai con `innerHTML`, per evitare di inserire codice HTML nella pagina. `innerHTML` lo uso solo con testi scritti da me.
- **Accessibilità:** label su tutti i campi, `alt` sulle copertine, `aria-live` sui messaggi, `aria-current` sul link della pagina attuale, stile visibile al focus e pulsanti veri (non `div`) per tutto ciò che si clicca. Ho anche una media query che toglie le animazioni a chi preferisce meno movimento e per il cambio dei dispositivi.
- **Codice diviso per compiti:** per esempio la parte della collezione sta in `collection.js` (scaffale, filtri, form) e la ricerca online in `search.js`.

## Struttura del progetto

```
soundlab/
  index.html
  login.html
  strumenti.html
  minigiochi.html
  collezione.html
  profilo.html
  privacy.html
  favicon.svg, favicon.png
  audio/          14 file .wav (note e drum pad)
  css/
    style.css
  js/
    common.js       login, salvataggio dati, menu, messaggi (tutte le pagine)
    audio.js        elenco delle note e riproduzione dei suoni
    home.js
    login.js
    instruments.js
    games.js
    collection.js   scaffale, filtri e form di aggiunta
    search.js       ricerca online degli album
    profile.js
    privacy.js
  README.md
```

## Limiti e cose che cambierei

- Il login è finto: non c'è un server, quindi non c'è un vero controllo delle credenziali. In un progetto vero servirebbe un backend, ma non è soggetto d'esame.
- I dati restano nel browser: se si cancellano i dati del sito, si perdono collezione e punteggi.
- La ricerca online dipende da MusicBrainz, che ha un limite di una richiesta al secondo e a volte è lento. Per questo ho aggiunto i tentativi automatici.
- Non tutti gli album hanno una copertina nel Cover Art Archive: in quel caso mostro un disco disegnato in CSS.
- I suoni sono sintetici e hanno un solo timbro. Con più tempo registrerei strumenti veri.

## Strumenti usati

Ho sviluppato il progetto con Visual Studio Code, pensandolo per i browser moderni (Chrome, Firefox, Edge). Ho usato Prettier per la formattazione e l'estensione "Live Server" per ill testing Real-Time. Ho simulato la privacy policy ispirandomi a documenti privacy e TOS trovati in giro.
L'idea è nata semplicemente da una mia passione personale!
