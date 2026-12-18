# Una notte, mille luci

Landing natalizia statica, pronta per GitHub Pages. Cielo, note e messaggio finale sono generati nel browser. Non c’è backend.

## Password

All’apertura si vede solo uno schermo scuro. La password non è nel codice: da lì si deriva una chiave con **PBKDF2** (SHA-256, 210.000 iterazioni) e si decifra un payload **AES-GCM**. Nel repository ci sono solo salt, IV e ciphertext, dentro `index.html`.

Se la password è sbagliata compare «Questa luce non si è accesa. Riprova.» Non ci sono altri indizi.

Dopo lo sblocco si apre il pannello **Prima, attiva l’audio**, poi il cielo.

### Limiti, da non confondere con un login

GitHub Pages è hosting statico.

- Non c’è autenticazione sul server, né sessioni, né rate limit.
- Chi scarica i file può provare password offline, senza limite.
- Una password corta o prevedibile non regge. Per un regalo riservato serve una frase lunga; non usare questa pagina per dati sensibili.
- Anche un repository privato non basta, se il sito Pages è pubblico: chi conosce l’URL arriva al cancello.
- Link e password vanno condivisi su canali separati.

Il prompt in fondo alla pagina, e il file di specifica del progetto, descrivono l’esperienza e quindi ne citano i testi. Il cancello protegge l’avvio della pagina, non rende segreto un testo già scritto altrove nello stesso repository.

## Cambiare password o messaggio

1. Copia `tools/payload.example.json` in `tools/payload.local.json` (questo file è ignorato da git).
2. Scrivi lì i testi da proteggere. Non mettere la password in quel file.
3. Genera il blocco cifrato, senza salvare la password su disco:

```powershell
$env:GATE_PW = "la frase scelta"
node tools/prepara.mjs tools\payload.local.json
Remove-Item Env:GATE_PW
```

4. Sostituisci `iterations`, `salt`, `iv` e `data` nell’oggetto `GATE` di `index.html`.
5. Cancella `tools/payload.local.json`.
6. Controlla che la password non compaia in nessun file da committare.

## Pubblicare su GitHub Pages

1. Crea un repository e carica i file nella radice. Non committare la password né `tools/payload.local.json`.
2. Su GitHub: **Settings → Pages**, branch principale, cartella **`/ (root)`**.
3. Apri `https://<utente>.github.io/<repository>/`.
4. Prova da telefono: password sbagliata, password giusta, audio, 18 luci, auguri, download PNG.
