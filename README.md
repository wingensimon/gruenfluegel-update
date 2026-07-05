# Gruenfluegel Investor Update (privat, mit Login)

Kleiner Express-Server, der das Investor-Update passwortgeschuetzt ausliefert.
User/Passwort kommen aus Railway-Variablen (`DASH_USER` / `DASH_PASS`) -- keine Secrets im Code.

## Deploy auf Railway
1. Dieses Repo zu GitHub pushen (oder in ein bestehendes Repo legen).
2. Railway -> **New Project** -> **Deploy from GitHub repo** -> dieses Repo.
3. Unter **Variables** setzen:
   ```
   DASH_USER=simon
   DASH_PASS=gruenfluegel-passwort-hier
   ```
4. **Generate Domain** -> du bekommst eine URL. Aufrufen -> Login mit User/Passwort.

## Lokal testen
```bash
cp .env.example .env      # Werte anpassen
npm install
DASH_USER=simon DASH_PASS=test npm start   # http://localhost:3000
```

## Update einspielen
Neue Version von `public/index.html` ersetzen, committen, pushen -- Railway deployt automatisch neu.

## Sicherheit
- Ohne gesetztes `DASH_PASS` liefert der Server nichts aus (503).
- `X-Robots-Tag: noindex` + `Cache-Control: no-store` gesetzt.
- Trotzdem: nur die URL an den vorgesehenen Kreis weitergeben.
