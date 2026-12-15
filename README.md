# Fullstack Institut

Projecte docent de full-stack amb un backend Express + PostgreSQL i un frontend que l'alumnat ha d'implementar. El backend inclou alumnes, professors, mòduls, matrícules, notes, autenticació amb JWT i redireccions segons el rol.

## Miniprojecte DI UD3 - Carlos Collado

### Funcionalitats implementades

- Inici de sessió amb autenticació JWT.
- Redirecció segons el rol de l'usuari.
- Consulta de mòduls, notes i comentaris de l'alumne.
- Consulta dels alumnes per part del professor.
- Assignació i modificació de notes i comentaris.
- Tancament de sessió.
- Control d'accés segons el rol.
- Gestió d'errors amb try/catch.
- Interfície responsive amb CSS.

El frontend està implementat amb HTML, CSS i JavaScript, sense utilitzar frameworks externs.

### Execució del nostre projecte

#### 1. Requisits previs

- Node.js 20 o superior.
- npm.
- Docker i Docker Compose.
- Visual Studio Code.
- Extensió Live Server de Visual Studio Code.
- Git (opcional, si es vol clonar el repositori).

Docker ha d'estar en funcionament abans d'executar el projecte.

Els ports 3000, 5432 i 5500 han d'estar disponibles.

#### 2. Descàrrega del projecte

Tenim dues opcions:

**Opció A: descarregar el ZIP**

Accedim al repositori:

https://github.com/CCC-Programoeba/Miniprojecte-DI-UD3

Premem Code > Download ZIP i descomprimim el fitxer.

**Opció B: clonar el repositori**

```bash
git clone https://github.com/CCC-Programoeba/Miniprojecte-DI-UD3.git
```

#### 3. Obrir el projecte

Obrim Visual Studio Code i seleccionem:

File > Open Folder

Seleccionem la carpeta `backend-express` que es troba
dins del projecte descarregat.

Obrim una terminal des de Visual Studio Code:

Terminal > New Terminal

#### 4. Configuració i instal·lació de dependències

Des de la terminal, dins de `backend-express`, executem:

```bash
cp .env.example .env
npm install
```

El fitxer `.env` conté les variables necessàries per a la
connexió amb PostgreSQL i l'autenticació dels usuaris.

#### 5. Arrancar la base de dades

```bash
docker compose up -d db
```

Comprovem el seu estat:

```bash
docker compose ps
```

Esperem fins que el contenidor aparega com a `healthy`.

La primera vegada, Docker descarrega PostgreSQL 17 i
executa automàticament `db/init/01-init.sql`, creant les
taules i les dades de prova.

#### 6. Arrancar el backend

```bash
npm start
```

El backend estarà disponible a:

http://localhost:3000

Deixem aquesta terminal oberta.

#### 7. Arrancar el frontend

Des de l'explorador de fitxers de Visual Studio Code,
obrim la carpeta `frontend`.

Fem clic amb el botó dret sobre `login.html` i seleccionem
Open with Live Server.

Accedim des del navegador a:

http://localhost:5500/frontend/login.html

Cal accedir al frontend mitjançant `localhost` i no
`127.0.0.1`, ja que el backend també utilitza `localhost`.
Si s'utilitzen adreces diferents, el navegador pot bloquejar
la cookie d'autenticació a causa de la política de seguretat
SameSite, impedint mantindre la sessió iniciada.

#### 8. Tornar a executar el projecte

Una vegada instal·lat i configurat el projecte, no cal
repetir els passos d'instal·lació.

Des de la carpeta `backend-express`, executem:

```bash
docker compose up -d db
npm start
```

Obrim novament `frontend/login.html` amb Live Server.

#### 9. Aturar el projecte

Aturem el backend amb Ctrl+C des de la terminal.

Aturem Live Server des de Visual Studio Code.

Aturem PostgreSQL:

```bash
docker compose stop db
```

Les dades de PostgreSQL es mantenen per a la pròxima
execució del projecte.

### Usuaris de prova

| Rol | Correu electrònic | Contrasenya |
|---|---|---|
| Alumne | alumne@escola.test | 1234 |
| Alumne | pau@escola.test | 1234 |
| Alumne | joan@escola.test | 1234 |
| Professor | laura@escola.test | 1234 |
| Professor | jordi@escola.test | 1234 |

Les credencials proporcionades són exclusivament per a l'entorn de proves.

### Fitxers del frontend

| Fitxer | Funcionalitat |
|---|---|
| login.html | Formulari d'inici de sessió |
| login.js | Autenticació i redirecció segons el rol |
| notes.html | Interfície de l'alumne |
| notes.js | Consulta de mòduls, notes i comentaris |
| avaluacio.html | Interfície del professor |
| avaluacio.js | Consulta d'alumnes i gestió de notes |
| estils.css | Estils compartits i disseny responsive |

### Repositori GitHub

https://github.com/CCC-Programoeba/Miniprojecte-DI-UD3

