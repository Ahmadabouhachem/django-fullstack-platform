# Django Fullstack Platform

A modern full-stack web application built around a REST API architecture,
a responsive frontend, and a PostgreSQL database.

> **Project status:** Under development — Django and Angular initialized.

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

Local development uses SQLite. Git ignores the generated database and virtual environment.

## Django on Windows PowerShell

Verified with Python 3.12.14 and Django 5.2.20 LTS on Linux.
From the repository root, create the environment once with Python 3.12 installed.

```powershell
Set-Location backend
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

### Run locally

In a new shell, return to `backend` and activate the environment again.
Generate a temporary key for this session. Changing it invalidates previously
signed data. Django requires a nonempty key and defaults to debug mode off.
Only enable debug mode locally. No .env file is loaded.

```powershell
$env:DJANGO_SECRET_KEY = python -c "import secrets; print(secrets.token_urlsafe(64))"
$env:DJANGO_DEBUG = "true"
python manage.py check
python manage.py migrate
python manage.py test
python manage.py runserver 127.0.0.1:8000
```

Open [the welcome page](http://127.0.0.1:8000/) and press Ctrl+C to stop the server.
If port 8000 is occupied, use `python manage.py runserver 127.0.0.1:18452`
and open http://127.0.0.1:18452/ instead. No application tests exist yet.

## Angular on Windows PowerShell

Use Node.js 24 LTS (24.15.0 or later in the 24.x series) with npm 11.
Verified on Linux with Node.js 24.22.3, npm 11.19.1, Angular 22.3.4,
Angular CLI 22.3.2 and TypeScript 6.0.3.
The project uses standalone components, client-side routing and SCSS.

To run both servers, leave Django running at http://127.0.0.1:8000/
in the first terminal. Open a second PowerShell terminal at the repository root.

```powershell
Set-Location frontend
npm ci
npm start
```

Open http://localhost:4200/. The welcome page runs independently.
API communication with Django is planned for a later step.
Keep secrets out of browser code. Use Ctrl+C in each terminal to stop its server.

From `frontend`, run the unit tests once and create a production build in `dist/`.

```powershell
npm test -- --watch=false
npm run build
```

Use `npx ng generate --help` to explore the local CLI's scaffolding options.

## Development Roadmap

- [x] Repository initialization
- [x] Django backend setup
- [ ] PostgreSQL integration
- [ ] REST API development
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
