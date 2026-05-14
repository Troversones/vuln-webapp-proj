# Vulnerable Web App Thesis Demo

This repository contains an intentionally vulnerable full-stack web application
created for a thesis project. The goal of the project is to demonstrate common
web application vulnerabilities in a controlled, educational environment.

> Warning: this application is intentionally insecure. Do not deploy it as a
> production system and do not expose it to the public internet.

## Technologies

- Frontend: Angular standalone components
- Backend: NestJS
- Database: SQLite
- ORM: TypeORM
- Containerization: Docker

The NestJS backend serves both the REST API and the built Angular frontend.

## Demonstrated Vulnerabilities

- Stored XSS
- IDOR - Insecure Direct Object Reference
- CSRF - Cross-Site Request Forgery
- Unsafe File Upload
- Clickjacking

## Demo Routes

- `/` - Home page
- `/login` - Demo login page
- `/xss` - Stored XSS demo
- `/idor` - IDOR explanation page
- `/profile/:id` - Profile target page for IDOR and CSRF
- `/csrf` - CSRF explanation and attack HTML example
- `/file-upload` - Unsafe File Upload demo
- `/clickjacking-demo` - Fake video player Clickjacking demo
- `/clickjacking-target` - Vulnerable iframe target page

## Demo Users

The application seeds the following demo users:

| Username | Password |
| --- | --- |
| `alice` | `alice123` |
| `bob` | `bob123` |
| `charlie` | `charlie123` |
| `diana` | `diana123` |
| `erik` | `erik123` |

## Running With Docker Hub Image

The source code is available in this GitHub repository, and the prebuilt Docker
image is already published on Docker Hub under:

```text
kisbencerobert/vuln-webapp:latest
```

On any machine with Docker Desktop installed, the application can be started with
one command:

```powershell
docker run --rm -p 3000:3000 -e RESET_AND_SEED=true kisbencerobert/vuln-webapp:latest
```

After the container starts, open the application in a browser:

```text
http://localhost:3000
```

The `RESET_AND_SEED=true` environment variable resets the demo SQLite database
and seeds the initial demo users and comments.

## Building The Docker Image Locally

If you want to build the image from the source code instead of pulling it from
Docker Hub:

```powershell
docker build -t vuln-webapp:latest .
```

Run the locally built image:

```powershell
docker run --rm -p 3000:3000 -e RESET_AND_SEED=true vuln-webapp:latest
```

Open:

```text
http://localhost:3000
```

## Local Development

### Frontend

```powershell
cd frontend
npm install
npm run start
```

The Angular dev server runs on:

```text
http://localhost:4200
```

### Backend

```powershell
cd backend
npm install
npm run start:dev
```

The backend runs on:

```text
http://localhost:3000
```

For a clean seeded database:

```powershell
cd backend
npm run start:dev:seed
```

This resets the SQLite database and seeds demo data.

## Important Backend Endpoints

- `GET /api/user/:id`
- `POST /api/user/:id/update`
- `POST /api/user/login`
- `GET /api/comments`
- `POST /api/comments`
- `POST /api/upload`
- `GET /api/upload/list`
- `/uploads/...` static file serving

## Notes About The Security Design

This project intentionally keeps several insecure patterns in place:

- user ownership checks are missing in the IDOR demo
- CSRF protections are not implemented for the profile update endpoint
- uploaded files are intentionally served publicly
- Stored XSS rendering is intentionally unsafe
- the Clickjacking target page is intentionally iframe-embeddable

These decisions are deliberate and serve the educational purpose of the thesis
project.

## Repository Layout

```text
frontend/   Angular frontend source
backend/    NestJS backend source
Dockerfile  Multi-stage Docker build
```

## Cleanup And Git Notes

The repository should not include generated or local runtime files such as:

- `node_modules`
- `dist`
- `.angular/cache`
- `backend/uploads`
- `*.sqlite`
- `.env`

These are ignored by the included `.gitignore` files.
