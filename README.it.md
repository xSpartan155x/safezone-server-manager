<div align="center">

<img src="img/icon.png" width="120" alt="">

# Safezone

**Un posto sicuro per i tuoi server di Unturned.**

Server manager per Unturned. Gratis, per Windows e Linux.

[**Scarica**](https://github.com/xSpartan155x/safezone-server-manager/releases/latest) · [Sito](https://xspartan155x.github.io/safezone-server-manager/) · [English](README.md) · [Offrimi un caffè](https://ko-fi.com/xspartan155x)

<img src="img/home-it.webp" alt="Pagina del server">

</div>

Safezone gestisce più server di Unturned dalla stessa installazione, ognuno con mappa, mod e regole sue.

## Cosa fa

- **Più server, una installazione**: il gioco si scarica una volta sola. Ogni server ha la sua cartella e le sue porte.
- **Salvataggio regolare**: Unturned da solo non salva a intervalli: ci pensa Safezone, e sempre prima di un backup.
- **Fake IP**: fai entrare gli amici senza aprire porte sul router.
- **Backup automatici**: a intervalli e sempre prima di un aggiornamento. Si ripristinano con un clic.
- **Si rialza da solo**: dopo un crash il server riparte, con un limite ai tentativi. Prima di fermarsi salva sempre.
- **Aggiornamenti e riavvii**: scegli gli orari. Chi sta giocando viene avvisato prima, se il gioco lo permette.
- **Porte senza mal di testa**: ti dice quali servono, cosa le blocca e come sistemarle. Chiede sempre prima di aprirle.
- **Pannello web**: gestisci il server dal telefono, con utenti e ruoli. Su Windows è spento finché non lo accendi.
- **Semplice o avanzata**: poche scelte chiare, oppure ogni impostazione. In italiano e inglese, tema chiaro e scuro.

## Schermate

<table>
<tr><td width="50%"><img src="img/rules-it.webp" alt="Regole spiegate"><br><b>Regole spiegate</b></td><td width="50%"><img src="img/mods-it.webp" alt="Mod"><br><b>Mod</b></td></tr>
<tr><td width="50%"><img src="img/backups-it.webp" alt="Backup"><br><b>Backup</b></td><td width="50%"><img src="img/auto-it.webp" alt="Orari automatici"><br><b>Orari automatici</b></td></tr>
<tr><td width="50%"><img src="img/connections-it.webp" alt="Porte e pannello web"><br><b>Porte e pannello web</b></td><td width="50%"><img src="img/create-it.webp" alt="Creazione guidata"><br><b>Creazione guidata</b></td></tr>
<tr><td width="50%"><img src="img/options-it.webp" alt="Opzioni"><br><b>Opzioni</b></td><td width="50%"><img src="img/access-it.webp" alt="Accesso"><br><b>Accesso</b></td></tr>
</table>

<div align="center"><img src="img/phone-it.webp" width="280" alt="Pannello web dal telefono"><br><b>Il pannello web, dal telefono</b></div>

## Installare

**Windows 10 / 11**

1. Scarica `Safezone-1.0.1-Setup.exe` dalla [pagina delle versioni](https://github.com/xSpartan155x/safezone-server-manager/releases/latest).
2. Aprilo. L’installer non è firmato, quindi Windows può mostrare un avviso: controlla che l’impronta SHA-256 sia quella scritta nella versione, poi scegli **Ulteriori informazioni** e **Esegui comunque**.
3. La guida crea il server e scarica tutto dalle fonti ufficiali.

**Linux** (x86_64, systemd)

```
tar -xzf safezone-1.0.1-linux.tar.gz
cd safezone-1.0.1-linux
sudo ./install.sh
```

Alla fine compaiono l’indirizzo del pannello e un codice per creare il primo amministratore.

**Aggiornamenti**: su Windows il programma ti dice quando esce una versione nuova e la installa quando premi, salvando prima i mondi. Su Linux ti mostra il comando da copiare. Un aggiornamento obbligatorio, per esempio per la sicurezza, serve per continuare a usarlo. Chi ha la 1.0.0 deve scaricare la 1.0.1 a mano, una volta sola.

Per il server servono circa 6 GB liberi su disco e 4 GB di RAM.

## Porte

| Porta | A cosa serve | Va aperta? |
|---|---|---|
| 27015 UDP | Farsi trovare su Steam | Solo senza Fake IP |
| 27016 UDP | Gioco | Solo senza Fake IP |
| 8602 TCP | Pannello web | Solo se vuoi usarlo da fuori |

Più server usano porte diverse, scelte in automatico: le trovi in Connessioni.

## Dati e privacy

Safezone non invia dati a chi lo sviluppa. Chiede solo a GitHub se c’è una versione nuova. Server, impostazioni e backup restano sul tuo computer, password e token sono cifrati. Disinstallare non cancella server e backup. [Privacy e note legali](https://xspartan155x.github.io/safezone-server-manager/privacy.html)

## Sostienilo

Le donazioni sono facoltative. [Offrimi un caffè su Ko-fi](https://ko-fi.com/xspartan155x)

## Licenza

Gratis da usare. Il codice sorgente non è pubblico: qui trovi installer, documentazione e segnalazioni. Vedi [LICENSE.txt](LICENSE.txt). Immagini del gioco e proprietari: [PHOTOS.md](PHOTOS.md).

Progetto indipendente, non affiliato né approvato da Smartly Dressed Games. Unturned è un marchio di Smartly Dressed Games.
