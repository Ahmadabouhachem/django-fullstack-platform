# Django Fullstack Platform

A modern full-stack web application built around a REST API architecture,
a responsive frontend, and a PostgreSQL database.

> **Project status:** Under development — Django REST Framework v1 health endpoint available alongside Angular and PostgreSQL.

## Project Overview

Django Fullstack Platform aims to provide a secure, scalable, and
maintainable foundation for full-stack web application development.

The project will follow a separation of concerns between the backend
and frontend, with communication through a REST API.

## Planned Technology Stack

| Category | Technology |
|----------|------------|
| Backend Language | Python |
| Backend Framework | Django |
| REST API | Django REST Framework |
| Frontend | Angular, TypeScript, HTML and SCSS |
| Database | PostgreSQL |
| Caching | Redis |
| Authentication | JSON Web Tokens (JWT) |
| Containerization | Docker |
| CI/CD | GitHub Actions |
| Testing | Automated backend and frontend testing |

## Project Goals

- Build a secure and maintainable REST API.
- Develop a responsive and user-friendly frontend.
- Maintain a clear separation between frontend and backend code.
- Implement secure authentication and authorization.
- Establish reliable database management practices.
- Improve performance through caching.
- Maintain code quality through automated testing.
- Automate integration and deployment workflows.
- Follow professional software engineering and DevOps practices.

## Repository structure

```text
django-fullstack-platform/
├── .gitignore
├── README.md
├── backend/
│   ├── api/ (__init__.py, urls.py, views.py, tests.py)
│   ├── .env.example (copy to ignored .env)
│   ├── config/ (__init__.py, asgi.py, settings.py, urls.py, wsgi.py)
│   ├── manage.py
│   └── requirements.txt
└── frontend/
    ├── .editorconfig
    ├── .prettierrc
    ├── angular.json
    ├── package.json
    ├── package-lock.json
    ├── tsconfig.json, tsconfig.app.json, tsconfig.spec.json
    ├── public/favicon.ico
    └── src/
        ├── index.html
        ├── main.ts
        ├── styles.scss
        └── app/
            ├── app.ts, app.html, app.scss
            ├── app.config.ts, app.routes.ts
            └── app.spec.ts
```

## PostgreSQL and Django on Windows

Django 5.2.20 uses PostgreSQL exclusively. Verified on Linux with Python 3.12.14
and PostgreSQL 17.12. Angular must use the Django API. Never put database
credentials in Angular or connect the browser directly to PostgreSQL.

### Before switching an existing checkout

Stop Django. From the repository root, check for local work before switching.
If Git lists changes, save them first. Stop on any command error.

```powershell
Set-Location "$HOME\Projects\django-fullstack-platform"
git status --short
git fetch origin
git switch main
git pull --ff-only origin main
Set-Location backend
```

If you have no virtual environment yet, run `py -3.14 -m venv .venv` once
(or use Python 3.12). Optional activation is `.\.venv\Scripts\Activate.ps1`.
The commands below work without activation.

Check the old SQLite file before changing settings. This reads counts only.

```powershell
if (Test-Path .\db.sqlite3) {
@'
import sqlite3
db = sqlite3.connect("file:db.sqlite3?mode=ro", uri=True)
for name, in db.execute("SELECT name FROM sqlite_master WHERE type='table'"):
    table = name.replace('"', '""')
    print(name, db.execute(f'SELECT count(*) FROM "{table}"').fetchone()[0])
'@ | .\.venv\Scripts\python.exe -
}
```

A fresh migrated database has 18 migrations, 6 content types, 24 permissions,
SQLite sequence metadata and empty remaining tables. If you see other data or
are unsure, **stop**. Keep the original file, make a private SQLite backup with
the SQLite backup API, verify integrity, and plan a separate Django export and
import into a clean database. Validate row counts and relationships before
switching. Migrations build schema and framework records. They do not copy users.

### Install or locate PostgreSQL

```powershell
Get-Service -Name 'postgresql*' -ErrorAction SilentlyContinue
Get-Command psql -ErrorAction SilentlyContinue
Get-NetTCPConnection -LocalPort 5432 -State Listen -ErrorAction SilentlyContinue
```

Keep a compatible supported installation. If port 5432 is occupied, identify
the service before proceeding. Never stop an unrelated service. For a new install:

1. Download the latest patched 17.x Windows x64 installer from
   [PostgreSQL](https://www.postgresql.org/download/windows/).
2. Select Server, pgAdmin 4 and Command Line Tools. Keep the default
   `C:\Program Files\PostgreSQL\17` directory and data outside this repository.
3. Save a strong unique postgres administrator password in a password manager.
   Use port 5432 if free. Keep access local and avoid firewall exceptions.
   Check that the installer-created PostgreSQL service is running in services.msc.
4. Add the bin directory below to your user Path via Windows Environment Variables
   and reopen VS Code, or use this session-only command. Adjust 17 if needed.

```powershell
$env:Path = "C:\Program Files\PostgreSQL\17\bin;$env:Path"
psql --version
pg_isready -h 127.0.0.1 -p 5432
psql -h 127.0.0.1 -p 5432 -U postgres -d postgres
```

### Create the development database

Use **one** method. First run these checks as the administrator in psql or
pgAdmin's Query Tool on the postgres database.

```sql
SHOW server_version;
SHOW listen_addresses;
SELECT rolname, rolcanlogin, rolsuper, rolcreatedb, rolcreaterole
FROM pg_roles WHERE rolname = 'django_app';
SELECT datname, pg_get_userbyid(datdba) AS owner, pg_encoding_to_char(encoding)
FROM pg_database WHERE datname = 'django_fullstack_db';
```

If either object exists, inspect its ownership, grants and contents before reuse.
Skip creation for existing objects. Never reset existing credentials or apply
the new database grants to an unrelated database. Keep listeners on loopback.

**psql** is recommended for beginners following these commands. Run each line
separately. At the hidden password prompt enter a unique password from a
password manager (32 or more random letters and digits work well).

```sql
CREATE ROLE django_app LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE;
\password django_app
CREATE DATABASE django_fullstack_db OWNER django_app ENCODING 'UTF8' TEMPLATE template0;
ALTER DATABASE django_fullstack_db SET timezone TO 'UTC';
REVOKE ALL ON DATABASE django_fullstack_db FROM PUBLIC;
\connect django_fullstack_db
REVOKE CREATE ON SCHEMA public FROM PUBLIC;
GRANT USAGE, CREATE ON SCHEMA public TO django_app;
\q
```

**pgAdmin 4 alternative**. Connect to the local server as postgres.
Under Login/Group Roles choose Create → Login/Group Role. Name it `django_app`,
set its password under Definition, and enable only Can login under Privileges.
Save. Under Databases choose Create → Database. Use `django_fullstack_db`,
owner `django_app`, UTF8 and template0. Save. In the new database's Query Tool
run the ALTER DATABASE, both REVOKE statements and GRANT above. Backslash commands
are specific to psql. Reconnect to pick up UTC.

### Configure the backend

These commands preserve an existing
.env and never print the generated key or password. Enter the **django_app**
password when prompted. If .env already exists, review missing fields privately
using [.env.example](backend/.env.example). Keep existing secrets.

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
git check-ignore .env
if (-not (Test-Path .env)) {
    Copy-Item .env.example .env
    .\.venv\Scripts\python.exe -c "import secrets,getpass,dotenv; dotenv.set_key('.env','DJANGO_SECRET_KEY',secrets.token_urlsafe(64)); dotenv.set_key('.env','DB_PASSWORD',getpass.getpass('django_app password: '))"
}
```

Fill in DB_NAME=django_fullstack_db and DB_USER=django_app in backend/.env.
Use DB_HOST=127.0.0.1 for IPv4. The key signs Django data. DB_NAME and DB_USER select the database and login.
DB_PASSWORD authenticates it at DB_HOST and DB_PORT (127.0.0.1:5432).
OS variables override backend/.env. Start a fresh terminal to clear old
session overrides. Debug defaults off. Enable it only for local development.

### Verify and run

Check the printed identity before migrating. Expect postgresql and
`(1, 'django_fullstack_db', 'django_app')`.

```powershell
$python = '.\.venv\Scripts\python.exe'
& $python manage.py check
& $python manage.py shell -c "from django.db import connection as c; q=c.cursor(); q.execute('SELECT 1,current_database(),current_user'); print(c.vendor,q.fetchone())"
& $python manage.py migrate --plan
& $python manage.py migrate
& $python manage.py showmigrations
& $python manage.py migrate --check
& $python manage.py test
$env:DJANGO_DEBUG = 'true'
& $python manage.py runserver 127.0.0.1:8000
```

Open http://127.0.0.1:8000/api/v1/health/ and stop with Ctrl+C. If busy, substitute 18452
in the command and URL. In pgAdmin refresh Databases → django_fullstack_db →
Schemas → public → Tables. Run these queries in that database's Query Tool
or psql. The admin session shows its own user. Connect as django_app to check
the application permissions. Expect 18 migrations and all seven names below.

```sql
SELECT current_database(), current_user, current_setting('TimeZone');
SELECT count(*) FROM django_migrations;
SELECT tablename FROM pg_tables WHERE schemaname = 'public'
AND tablename IN ('django_migrations','django_content_type','django_session',
'django_admin_log','auth_user','auth_group','auth_permission');
```

- Connection refused — check service, host and port with pg_isready.
- Authentication failed — check the application password and OS overrides.
- Permission denied on public — verify ownership and schema grants in the correct database.
- Future tests needing database creation — have an administrator provision a
  separate disposable test database owned by a dedicated test login. Use
  isolated test settings and `test --keepdb`. Keep CREATEDB disabled for django_app.


## REST API v1

From `backend` with PostgreSQL running and the environment configured above,
run the following in PowerShell. Tests use DRF's APIClient with database access
blocked. Django's development server still checks migrations at startup.

```powershell
$python = '.\.venv\Scripts\python.exe'
& $python -m pip install -r requirements.txt
& $python manage.py check
& $python manage.py test
$env:DJANGO_DEBUG = 'true'
& $python manage.py runserver 127.0.0.1:8000
```

In a second terminal run `Invoke-RestMethod http://127.0.0.1:8000/api/v1/health/`.
The public GET returns HTTP 200 and this JSON.

```json
{"status":"ok","message":"API is running successfully","version":"v1"}
```

This checks process liveness only. It skips authentication and database queries.
HEAD and OPTIONS are supported. Writes return 405. Add v1 routes to
`backend/api/urls.py`. New DRF views require authenticated sessions by default.
Keep CSRF checks for session writes. Add JWT later through the authentication
class list. JSON is the only parser and renderer. DRF handles API exceptions
with standard status codes and JSON detail or field errors. Generic list views
paginate by 25 using `?page=2`.

Set `CORS_ALLOWED_ORIGINS` in backend/.env to comma-separated exact origins
including scheme and port. If omitted, debug mode allows http://localhost:4200
and non-debug mode allows none. An empty value disables cross-origin access.
Only /api/ routes receive CORS headers. Cross-origin cookies are disabled.

Anonymous traffic is limited to 60 requests per minute per IP, including health
probes. Authenticated users get 300 per minute. Excess requests return 429.
The default cache is per process and the client IP comes from the direct peer.
Before deploying, configure trusted proxies, shared throttling and upstream
rate limits. Set production hosts, disable debug, enforce HTTPS, enable secure
session and CSRF cookies, then configure HSTS after verifying TLS.
Run `python manage.py check --deploy` against deployment settings.

## Angular on Windows PowerShell

Use Node.js 24 LTS (24.15.0 or later in the 24.x series) with npm 11.
Verified on Linux with Node.js 24.22.3, npm 11.19.1, Angular 22.3.4,
Angular CLI 22.3.2 and TypeScript 6.0.3.
The project uses standalone components, client-side routing and SCSS.

To run both servers, leave Django running at http://127.0.0.1:8000/
in the first terminal. Open a second PowerShell terminal at the repository root.

```powershell
Set-Location frontend
npm.cmd ci
npm.cmd start
```

Open http://localhost:4200/. The welcome page runs independently.
API communication with Django is planned for a later step.
Keep secrets out of browser code. Use Ctrl+C in each terminal to stop its server.

From `frontend`, run the unit tests once and create a production build in `dist/`.

```powershell
npm.cmd test -- --watch=false
npm.cmd run build
```

Use `npx ng generate --help` to explore the local CLI's scaffolding options.

## Development Roadmap

- [x] Repository initialization
- [x] Django backend setup
- [x] PostgreSQL integration
- [x] REST API foundation and health check
- [x] Angular frontend setup
- [ ] JWT authentication
- [ ] Redis caching
- [ ] Docker integration
- [ ] Automated testing
- [ ] CI/CD with GitHub Actions

## Security

Sensitive credentials, environment variables, private keys, and local
configuration files must never be committed to version control.

## Local Development

The backend supports local development using Python virtual environments.
