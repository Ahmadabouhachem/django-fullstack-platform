# Django Fullstack Platform

A modern full-stack web application built around a REST API architecture,
a responsive frontend, and a PostgreSQL database.

> **Project status:** Under development — Django backend initialized.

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
| Frontend | Vue.js or Angular (to be decided) |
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

## Backend structure

```text
backend/
├── config/
│   ├── __init__.py
│   ├── asgi.py
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── manage.py
└── requirements.txt
```

Local development uses SQLite. Git ignores the generated database and virtual environment.

## Windows PowerShell setup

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

## Development Roadmap

- [x] Repository initialization
- [x] Django backend setup
- [ ] PostgreSQL integration
- [ ] REST API development
- [ ] Frontend setup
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
