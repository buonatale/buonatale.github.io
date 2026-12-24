# Una notte, mille luci — specifica e prompt completo

## Obiettivo

Creare una landing page natalizia interattiva, elegante e con effetto “wow”, da regalare virtualmente a un team di lavoro. La pagina deve essere ospitabile su **GitHub Pages**, quindi completamente statica: niente backend, database, API server o autenticazione lato server.

La pagina non deve contenere:

- nomi di persone;
- nomi, loghi o riferimenti a aziende;
- dati personali;
- immagini, musiche, font o altri asset coperti da copyright;
- riferimenti interni a progetti o episodi aziendali.

Tutto deve essere generato tramite codice: grafica, animazioni e suoni.

## Concept

Titolo di lavoro: **Una notte, mille luci**.

L’esperienza è una piccola cerimonia interattiva:

1. L’utente arriva su una schermata scura e minimale e inserisce una password.
2. Dopo l’accesso vede un cielo notturno quasi vuoto, con aurora boreale tenue, neve leggera e una sola istruzione: **“Tocca il cielo.”**
3. Ogni tocco o clic accende una stella nel punto scelto, produce un bagliore e riproduce una nota musicale dolce.
4. Le stelle vengono collegate da linee sottili, come una costellazione creata dall’utente.
5. Dopo un numero sufficiente di stelle, la costellazione si trasforma gradualmente in un albero di Natale stilizzato fatto di luci.
6. Alla fine compare il messaggio natalizio e un pulsante per scaricare la propria costellazione come immagine PNG.

Frase finale proposta:

> **Grazie per aver acceso quest’anno.**  
> **Buon Natale.**

Testo secondario opzionale, da personalizzare:

> Un piccolo cielo creato da voi, una luce alla volta.

Firma opzionale:

> — Antonio

## Vincoli tecnici

- Hosting: GitHub Pages.
- Stack preferito: HTML, CSS e JavaScript vanilla.
- Nessuna dipendenza obbligatoria e nessun asset esterno.
- Struttura semplice:
  - `index.html`
  - `styles.css`
  - `app.js`
  - eventuale `README.md`
- Deve funzionare aprendo il sito da GitHub Pages e, se possibile, anche in locale.
- Deve essere responsive e ottimizzato per smartphone e desktop.
- Deve rispettare `prefers-reduced-motion`.
- Deve gestire correttamente ridimensionamento finestra e rotazione telefono.
- Deve limitare il device pixel ratio e il numero di particelle per non consumare troppa batteria o CPU.
- Deve mettere in pausa le animazioni quando la scheda non è visibile.
- Deve essere accessibile da tastiera almeno per password, pulsanti e azioni principali.

## Password e sicurezza

GitHub Pages è hosting statico: non esiste una vera autenticazione lato server, non ci sono sessioni sicure e non è possibile applicare rate limiting reale.

La soluzione preferita è cifrare il contenuto protetto lato client:

- Derivare una chiave dalla password con PBKDF2 tramite Web Crypto API.
- Usare AES-GCM per cifrare il payload contenente almeno il messaggio finale e, se pratico, la configurazione dell’esperienza.
- Nel repository pubblicare solo salt, IV e payload cifrato in Base64.
- Non scrivere mai la password in chiaro nel codice, nel README o nei commit.
- Se la password è errata, mostrare un messaggio gentile e non rivelare dettagli tecnici.
- Usare una password lunga e non banale, perché un attaccante può scaricare il payload e provare password offline.
- Chiarire nel README che questa è una protezione adeguata per un regalo riservato, non per dati sensibili.

Se la cifratura completa rende il progetto troppo complesso, è accettabile una prima versione con controllo password lato client, ma deve essere dichiarata esplicitamente come semplice barriera visiva e non come sicurezza reale.

Placeholder da sostituire prima della pubblicazione:

- `[PASSWORD_LUNGA_DA_SCEGLIERE]`
- `[MESSAGGIO_FINALE]`
- `[FIRMA_OPZIONALE]`

## Esperienza utente dettagliata

### 1. Schermata password

- Sfondo blu notte molto scuro.
- Una piccola stella luminosa o un punto di luce centrale.
- Titolo discreto: **Una notte, mille luci**.
- Testo breve: **“C’è un piccolo cielo per voi.”**
- Campo password e pulsante **Entra**.
- Nessun riferimento aziendale o personale.
- Errore password con animazione discreta e messaggio: **“Questa luce non si è accesa. Riprova.”**

### 2. Cielo interattivo

- Canvas a schermo intero.
- Gradiente notturno profondo.
- Aurora boreale tenue generata con gradienti e movimento lento.
- Stelle di fondo piccole e quasi immobili.
- Neve leggera, con fiocchi di dimensioni e velocità diverse.
- Silhouette molto discreta di colline o abeti in basso, disegnata via canvas o SVG inline.
- Istruzione centrale o in basso: **“Tocca il cielo.”**
- Contatore discreto opzionale: per esempio piccoli punti che si accendono, senza trasformarlo in un gioco a punti.

### 3. Interazione

- Ogni clic/tocco crea una stella principale nel punto scelto.
- La stella nasce con un bagliore e una piccola onda luminosa.
- Le stelle vengono collegate in ordine con linee sottili e semitrasparenti.
- Ogni stella riproduce una nota da una scala pentatonica, così qualsiasi sequenza suona armoniosa.
- Le note devono essere generate con Web Audio API, senza file audio.
- Il suono deve partire solo dopo un’interazione dell’utente, per rispettare le policy dei browser.
- Aggiungere un controllo discreto per silenziare/riattivare il suono.
- Evitare note troppo forti o frequenze fastidiose; usare un inviluppo morbido e un leggero riverbero simulato o delay, se semplice.

### 4. Trasformazione finale

- Dopo circa 18–24 stelle, oppure dopo un pulsante discreto **“Accendi l’albero”** che appare dopo alcune stelle, inizia la trasformazione.
- Le stelle si muovono lentamente verso posizioni predefinite che formano un albero di Natale stilizzato.
- Le linee si riorganizzano o svaniscono dolcemente.
- Compare una stella più luminosa sulla punta dell’albero.
- Le luci dell’albero pulsano in modo delicato.
- La neve continua, ma senza distrarre dal messaggio.
- Compare la frase finale con una transizione lenta.

### 5. Download

- Pulsante **Scarica la tua costellazione**.
- Genera un PNG dal canvas o da un canvas fuori schermo.
- L’immagine deve includere cielo, costellazione/albero e frase finale.
- Nome file suggerito: `una-notte-mille-luci.png`.
- Se il download non è supportato, mostrare un messaggio semplice.

### 6. Ricomincia

- Pulsante discreto **Ricomincia** per cancellare le stelle e ripetere l’esperienza.
- Non deve richiedere ricaricamento della pagina.

## Direzione visiva

- Elegante, poetica, natalizia senza essere kitsch.
- Palette:
  - blu notte profondo;
  - indaco;
  - azzurro ghiaccio;
  - bianco caldo;
  - oro tenue per le luci principali;
  - verde aurora molto desaturato.
- Tipografia di sistema elegante, senza font esterni.
- Testi grandi, leggibili e con molto spazio vuoto.
- Niente emoji come elementi principali dell’interfaccia.
- Niente card aziendali, loghi, icone stock o illustrazioni esterne.
- L’effetto wow deve venire da luce, movimento, suono e trasformazione, non da decorazioni eccessive.

## Prestazioni e qualità

- Animazioni con `requestAnimationFrame`.
- Delta time per movimenti coerenti a frame rate diversi.
- Device pixel ratio massimo consigliato: 2.
- Numero di fiocchi e stelle di fondo adattato alla dimensione dello schermo.
- Nessun layout shift evidente.
- Test su:
  - Chrome desktop;
  - Safari iPhone;
  - Chrome Android, se possibile;
  - finestra stretta e rotazione schermo;
  - password corretta e errata;
  - suono attivo e silenziato;
  - download PNG;
  - `prefers-reduced-motion`.

## Pubblicazione su GitHub Pages

1. Creare un repository dedicato.
2. Inserire i file statici nella root oppure in una cartella `docs/`.
3. In GitHub andare in **Settings → Pages**.
4. Scegliere il branch e la cartella da pubblicare.
5. Verificare l’URL pubblico da telefono e desktop.
6. Condividere link e password tramite canali separati, se possibile.
7. Non committare mai la password in chiaro.

Nota: anche se il repository è privato, il sito GitHub Pages pubblicato può essere raggiungibile da chi conosce l’URL, salvo piani e configurazioni specifiche con controlli di accesso. La password lato client resta quindi una barriera, non un controllo di accesso server.

## Criteri di accettazione

Il lavoro è completo quando:

- la pagina si apre da GitHub Pages senza errori in console;
- la password corretta sblocca l’esperienza e quella errata no;
- non compaiono nomi, loghi, dati personali o asset esterni;
- toccando il cielo nascono stelle collegate e note armoniose;
- la trasformazione in albero avviene in modo fluido;
- la frase finale natalizia è leggibile su telefono e desktop;
- il PNG scaricato rappresenta correttamente la scena;
- l’esperienza resta fluida e non scalda eccessivamente il telefono;
- il README spiega limiti della password e procedura di pubblicazione.

---

# Prompt completo da incollare a un agente di coding

```text
Crea una landing page natalizia interattiva chiamata “Una notte, mille luci”, pronta per GitHub Pages.

CONTESTO
È un regalo virtuale per un team di lavoro. Deve essere generica, elegante e con effetto wow. Non deve contenere nomi di persone, nomi o loghi aziendali, dati personali, riferimenti interni, immagini esterne, musiche esterne, font esterni o asset coperti da copyright. Tutto deve essere generato via codice.

VINCOLI TECNICI
- Hosting GitHub Pages, sito completamente statico.
- HTML, CSS e JavaScript vanilla.
- Nessun backend, database, API server o dipendenza obbligatoria.
- Struttura semplice: index.html, styles.css, app.js, README.md.
- Responsive per smartphone e desktop.
- Canvas 2D per la scena.
- Web Audio API per note generate nel browser.
- Rispetta prefers-reduced-motion.
- Limita device pixel ratio e particelle per prestazioni e batteria.
- Pausa animazioni quando la scheda non è visibile.
- Gestisci resize e rotazione senza rompere la scena.

PASSWORD
GitHub Pages non offre autenticazione server. Implementa una protezione lato client il più seria possibile:
- deriva una chiave dalla password con PBKDF2 tramite Web Crypto API;
- cifra con AES-GCM almeno il messaggio finale e la configurazione protetta;
- pubblica solo salt, IV e payload cifrato;
- non scrivere mai la password in chiaro nel codice o nel README;
- password errata: messaggio gentile “Questa luce non si è accesa. Riprova.”;
- documenta nel README che una password debole può essere attaccata offline e che questa soluzione è adatta a un regalo riservato, non a dati sensibili.
Usa placeholder chiari per password e messaggio finale, con istruzioni per generarli/sostituirli prima della pubblicazione. Se fornisci uno script o una pagina locale per generare il payload cifrato, assicurati che non venga pubblicato con la password dentro.

ESPERIENZA
1. Schermata iniziale scura e minimale:
   - titolo “Una notte, mille luci”;
   - testo “C’è un piccolo cielo per voi.”;
   - campo password e pulsante “Entra”.
2. Dopo l’accesso:
   - cielo notturno a schermo intero;
   - aurora boreale tenue;
   - stelle di fondo;
   - neve leggera;
   - silhouette discreta di colline/abeti;
   - istruzione “Tocca il cielo.”
3. Ogni clic o tocco:
   - crea una stella luminosa nel punto scelto;
   - mostra un piccolo bagliore/onda;
   - collega la stella alle precedenti con linee sottili;
   - riproduce una nota dolce da una scala pentatonica generata con Web Audio API.
4. Dopo circa 18–24 stelle, o tramite pulsante discreto “Accendi l’albero” disponibile dopo alcune stelle:
   - le stelle si muovono lentamente e formano un albero di Natale stilizzato;
   - compare una stella luminosa sulla punta;
   - le luci pulsano delicatamente;
   - compare il messaggio finale.
5. Messaggio finale:
   “Grazie per aver acceso quest’anno.
   Buon Natale.”
   Testo secondario opzionale:
   “Un piccolo cielo creato da voi, una luce alla volta.”
   Firma opzionale placeholder: “[FIRMA_OPZIONALE]”.
6. Aggiungi:
   - pulsante “Scarica la tua costellazione” che esporta un PNG con scena e messaggio;
   - pulsante discreto “Ricomincia”;
   - controllo per silenziare/riattivare il suono.

DIREZIONE VISIVA
- Elegante, poetica, natalizia ma non kitsch.
- Palette blu notte, indaco, azzurro ghiaccio, bianco caldo, oro tenue, verde aurora desaturato.
- Tipografia di sistema, nessun font esterno.
- Molto spazio vuoto, testi leggibili, niente emoji come decorazione principale.
- L’effetto wow deve venire da luce, movimento, suono e trasformazione.

QUALITÀ
- Animazioni con requestAnimationFrame e delta time.
- Nessun errore in console.
- Accessibilità base: label per password, focus visibile, pulsanti reali, contrasto sufficiente.
- Testa mentalmente e, se possibile, concretamente: password corretta/errata, touch, mouse, resize, rotazione, suono, download PNG, reduced motion.
- README con istruzioni di pubblicazione GitHub Pages, sostituzione password/messaggio e limiti di sicurezza.

CONSEGNA
Fornisci tutti i file completi e pronti da committare. Spiega brevemente:
- come cambiare password e messaggio;
- come pubblicare su GitHub Pages;
- quali limiti ha la protezione password su hosting statico.
Non usare asset esterni e non inserire dati personali o riferimenti aziendali.
```


---

# Aggiornamento finale approvato — 18 dicembre 2026

La versione interattiva approvata da Antonio include anche:

- pannello iniziale centrale e ben visibile **“Prima, attiva l’audio”**, con grande pulsante **“Attiva l’audio e inizia”**, promemoria per iPhone di disattivare il silenzioso e alzare il volume, e scelta secondaria esplicita **“Continua senza audio”**;
- cielo inattivo finché l’utente non sceglie se attivare l’audio, così nessuna luce viene accesa in silenzio per distrazione;
- audio generato via Web Audio API, senza file esterni: note dei tocchi sempre coerenti con l’accordo in corso, timbro da celesta/music box, posizione stereo in base al punto toccato, riverbero, pad ambientale caldo, basso morbido e arpeggi sommessi;
- 18 luci per completare la costellazione e trasformarla in albero di Natale;
- dopo l’albero, call to action gialla, luminosa e lampeggiante: **“Non è finita: tocca ancora lo schermo”**, con spiegazione che ogni tocco regala una frase d’augurio e che ce ne sono 12 da scoprire;
- a ogni tocco successivo: onda di luce sull’albero, anelli dal punto toccato, cometa verso la stella in cima, aurora ravvivata, ornamenti colorati permanenti, frase d’augurio e arpeggio musicale;
- conteggio dinamico delle frasi ricevute, per esempio **“Continua a toccare lo schermo — hai ricevuto 3 frasi su 12”**;
- al dodicesimo augurio, piccolo gran finale con scintille, campanellini e frase **“Che siano tutti tuoi.”**;
- download dello sfondo PNG includendo albero e ornamenti;
- pulsante Ricomincia che azzera luci, ornamenti e auguri e rimostra il pannello audio se l’audio è spento o è stato saltato.

## Cosa manca ancora

L’unica parte non ancora implementata nella versione approvata è la **password**.

Il prossimo intervento deve partire dall’HTML approvato e aggiungere soltanto il cancello password, senza ridisegnare l’esperienza e senza perdere audio, animazioni, call to action o finale con gli auguri.

Requisiti password:

- schermata password prima del pannello audio;
- password lunga scelta da Antonio, mai scritta in chiaro nel codice, nel README o nei commit;
- payload protetto cifrato con AES-GCM;
- chiave derivata dalla password con PBKDF2 tramite Web Crypto API;
- nel repository solo salt, IV e payload cifrato;
- messaggio gentile in caso di password errata;
- documentazione chiara dei limiti su GitHub Pages: hosting statico, niente autenticazione server, niente rate limiting reale, password debole attaccabile offline;
- dopo lo sblocco, mostrare il pannello **“Prima, attiva l’audio”** già approvato.

## Prompt aggiornato da usare con l’HTML approvato

```text
Ti fornisco l’HTML approvato di “Una notte, mille luci”, una landing page natalizia interattiva pronta per GitHub Pages.

Il tuo compito NON è ridisegnarla. Devi partire da questo file e aggiungere soltanto la protezione con password, preservando integralmente:
- pannello iniziale “Prima, attiva l’audio” con promemoria iPhone sul silenzioso;
- scelta secondaria “Continua senza audio”;
- cielo interattivo con 18 luci;
- trasformazione in albero di Natale;
- audio Web Audio generato via codice, con note coerenti con gli accordi, pad, riverbero e finale musicale;
- call to action gialla lampeggiante “Non è finita: tocca ancora lo schermo”;
- 12 frasi d’augurio sbloccate una alla volta toccando ancora lo schermo;
- ornamenti, cometa, onda di luce e gran finale “Che siano tutti tuoi.”;
- download PNG e pulsante Ricomincia;
- compatibilità smartphone/desktop e GitHub Pages.

PASSWORD
GitHub Pages è hosting statico e non offre autenticazione server. Implementa la protezione lato client più seria possibile:
- schermata password elegante e coerente con la pagina, prima del pannello audio;
- deriva la chiave dalla password con PBKDF2 tramite Web Crypto API;
- cifra con AES-GCM il payload protetto necessario ad avviare l’esperienza e mostrare i contenuti finali;
- pubblica solo salt, IV e payload cifrato;
- non scrivere mai la password in chiaro nel codice, nel README o nei commit;
- usa placeholder chiari e fornisci istruzioni o uno strumento locale per generare il payload con la password scelta da me;
- password errata: messaggio gentile, nessun dettaglio tecnico;
- documenta che una password debole può essere attaccata offline e che non esistono rate limiting o sessioni server su GitHub Pages.

VINCOLI
- Nessun nome di persona, azienda, logo, dato personale o riferimento interno.
- Nessun asset esterno necessario all’esperienza principale.
- Nessun backend, database o build obbligatoria.
- Mantieni prestazioni, accessibilità e prefers-reduced-motion.
- Verifica password corretta/errata, audio iPhone dopo interazione, touch, mouse, resize, download PNG e assenza di errori console.

CONSEGNA
Restituisci l’HTML completo aggiornato, pronto da rinominare index.html e pubblicare su GitHub Pages, più istruzioni brevi per impostare la password e pubblicare. Segnala esplicitamente eventuali compromessi di sicurezza dovuti all’hosting statico.
```

## Versione 2 approvata — 18 dicembre 2026

- Layout senza scroll su mobile e desktop: albero grande nella zona alta, messaggio finale, call to action e controlli nella fascia inferiore; nessuna scritta sopra l'albero.
- Call to action solo come scritta gialla piccola lampeggiante, senza bottone/fondo giallo.
- Dopo il finale, la parola d'augurio compare esattamente nel punto toccato, sale leggermente e svanisce; ai bordi rientra solo quanto basta per restare leggibile.
- Al completamento dell'albero parte Jingle Bells (ritornello, melodia di dominio pubblico) a carillon con campanellini da slitta e accompagnamento, generata via Web Audio senza file esterni.
- Albero già vestito con 25 palline colorate; ogni augurio ne aggiunge due fino a 49.
- Dodici coreografie diverse tra palline e stelle, una per augurio, sincronizzate sul battito e sugli accordi di Jingle Bells.
- Messaggio finale consapevole della data di apertura: prima di Natale Buon Natale con nota sull'anticipo e data; vigilia e Natale con frasi dedicate; dal 26 dicembre in poi Buon anno notando che Natale è passato, con data in chiaro; anche lo sfondo PNG usa lo stesso augurio.
- La protezione password cifrata sta prima del pannello audio: nel sorgente solo salt, IV e payload AES-GCM, mai la password in chiaro.

## Versione 3 — 24 dicembre 2026

- Stessa esperienza e stesso cancello password della versione 2.
- Audio più compatibile, anche su Android: il contesto audio parte già alla pressione del pulsante, con ripresa se l’uscita si sospende.
