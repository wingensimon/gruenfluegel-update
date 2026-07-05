const express = require('express');
const path = require('path');

const app = express();

const USER = process.env.DASH_USER || 'simon';
const PASS = process.env.DASH_PASS || '';

// Basic-Auth. Passwort/User kommen aus Railway-Variablen, nicht aus dem Code.
// ue-Umlaut (gruenfluegel) robust behandeln: utf8 UND latin1 pruefen,
// da Browser Basic-Auth-Credentials unterschiedlich kodieren.
function credentialsOk(header) {
  if (!header) return false;
  const [scheme, encoded] = header.split(' ');
  if (scheme !== 'Basic' || !encoded) return false;
  for (const enc of ['utf8', 'latin1']) {
    const decoded = Buffer.from(encoded, 'base64').toString(enc);
    const idx = decoded.indexOf(':');
    if (idx === -1) continue;
    const u = decoded.slice(0, idx);
    const p = decoded.slice(idx + 1);
    if (u === USER && p === PASS) return true;
  }
  return false;
}

app.use((req, res, next) => {
  if (!PASS) {
    // Kein Passwort gesetzt -> aus Sicherheitsgruenden alles sperren.
    res.status(503).send('Server nicht konfiguriert: DASH_PASS fehlt.');
    return;
  }
  if (credentialsOk(req.headers.authorization)) return next();
  res.set('WWW-Authenticate', 'Basic realm="Gruenfluegel Investor Update", charset="UTF-8"');
  res.status(401).send('Authentifizierung erforderlich.');
});

// Kein Caching sensibler Inhalte im Browser-Cache.
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  res.set('X-Robots-Tag', 'noindex, nofollow');
  next();
});

app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Investor Update laeuft auf Port ' + port));
