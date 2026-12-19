# JobTrack — MERN Job Application Tracker

## 🚀 Live Demo

**🚀 [OPEN JOBTRACK LIVE](https://jobtrack-frontend-chmv.onrender.com)**

- **Source code:** [GitHub repository](https://github.com/Divyadhar1704/JobTrack)
- **Backend API:** [JobTrack API](https://jobtrack-api-wj6i.onrender.com)

## 📸 Application Screenshots

### Dashboard
![JobTrack Dashboard](docs/screenshots/dashboard.png)

### Applications
![JobTrack Applications](docs/screenshots/applications.png)

### Add Application Form
![Add Application Form](docs/screenshots/add-application.png)

---

JobTrack is a web app for organizing job applications, tracking their progress,
and keeping interview details and notes together. It was built for the Frigga
Cloud Labs Software Developer Intern technical assessment.

## Problem and user workflows

Keeping application dates, follow-ups, interview details, and outcomes across
many job searches can be difficult. JobTrack provides one dashboard and
application list to keep those records organized.

1. Add an opportunity with its company, role, application date, and optional
   job details.
2. Review application totals and recent opportunities on the dashboard.
3. Search by company, role, or location, filter by status, and sort the list.
4. Update an application as it progresses through interviews, offers, or other
   outcomes; add notes and interview dates.
5. Remove an application that is no longer relevant.

## Features

- Dashboard totals for tracked applications, active applications, interviews,
  and offers, plus a recent-applications list
- Create, read, update, and delete application records
- Search, status filtering, and sorting
- Company, role, location, job type, salary/stipend, application date, status,
  job posting URL, description, notes, and interview date fields
- Responsive dashboard, navigation, application table, and add/edit dialog
- Loading, empty, validation, and API error states
- Express API input validation and Mongoose schema validation

## Technology

- **MERN:** MongoDB, Express.js, React, and Node.js
- **Client:** Vite, Tailwind CSS, Axios, and Lucide React
- **Server:** Mongoose, express-validator, dotenv, and CORS
- **Tests:** Jest and Supertest; API/controller tests use an isolated model
  double, and schema validation is tested directly

## Architecture

This repository is an npm-workspaces application with two packages:

- `client/` is a React single-page application. Its page components call
  `client/src/services/jobService.js`, which sends requests to the configured
  API base URL. Dashboard statistics and recent applications are fetched from
  the API; application search, status, and sort filters are sent as query
  parameters.
- `server/` starts an Express API after connecting to MongoDB. The app mounts
  the job router at `/api/jobs`; route handlers validate requests and use the
  Mongoose `Job` model for persistence. The health endpoint is `/api/health`.
- `docs/` contains the API reference, development activity log, and
  application screenshots.

See [API documentation](docs/api.md) for request and response details.

## Requirements

- Node.js 20 or newer and npm
- MongoDB locally, or a MongoDB Atlas cluster

## Install and configure

Install dependencies from the repository root:

```sh
npm install
```

In PowerShell, create local environment files from the examples:

```powershell
Copy-Item server\.env.example server\.env
Copy-Item client\.env.example client\.env
```

Configure these variables in the corresponding `.env` files. Use your own
values locally; do not commit real credentials or connection strings.

| File | Variable | Purpose | Example placeholder |
| --- | --- | --- | --- |
| `server/.env` | `PORT` | API listening port | `<port>` |
| `server/.env` | `NODE_ENV` | Runtime environment | `<development-or-production>` |
| `server/.env` | `MONGODB_URI` | MongoDB connection string | `<your-mongodb-connection-string>` |
| `server/.env` | `CLIENT_URL` | Additional allowed browser origin | `<your-client-origin>` |
| `client/.env` | `VITE_API_URL` | API origin or API base path; client adds `/api` if needed | `<your-api-origin-or-api-base-url>` |

The committed `.env.example` files contain local-development defaults only.
`.gitignore` excludes `.env` and `.env.*` while allowing the example files.
Never put production credentials in examples or source code.

## MongoDB Atlas setup

1. Create an Atlas project and cluster, then create a database user with only
   the permissions the app needs.
2. In Atlas Network Access, allow connections from the development machine and
   the deployed API service's egress IPs, as applicable. Avoid broad network
   access where a narrower allowlist is available.
3. Copy the cluster's application connection string and replace its database
   user, password, and database-name placeholders. URL-encode special
   characters in the password.
4. Put the completed value in `MONGODB_URI` in the local `server/.env`, or in
   the hosting provider's private backend environment settings. Do not paste it
   into this README, commit it, or share it publicly.
5. Start the server and check `/api/health`. A healthy HTTP response confirms
   the API process is responding; the server only begins listening after its
   configured database connection succeeds.

## Run locally

Open two terminals in the repository root. Start the backend in one:

```sh
npm run dev:server
```

Start the Vite frontend in the other:

```sh
npm run dev
```

By default, the API is at `http://localhost:5000` and the client is at
`http://localhost:5173`. Set `VITE_API_URL` if the API runs at a different
address. The client accepts either an API origin or a URL already ending in
`/api`.

## API endpoints

The API is mounted at `/api`. Main endpoints:

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Health response |
| `GET` | `/api/jobs` | List applications; supports search, status, and sorting query parameters |
| `GET` | `/api/jobs/stats` | Dashboard totals by status |
| `GET` | `/api/jobs/:id` | Read one application |
| `POST` | `/api/jobs` | Create an application |
| `PUT` | `/api/jobs/:id` | Update one or more application fields |
| `DELETE` | `/api/jobs/:id` | Delete an application |

See [docs/api.md](docs/api.md) for supported fields, query parameters, example
payloads, and response/error shapes.

## Live demo and screenshots

The live frontend is [jobtrack-frontend-chmv.onrender.com](https://jobtrack-frontend-chmv.onrender.com);
the deployed API is [jobtrack-api-wj6i.onrender.com](https://jobtrack-api-wj6i.onrender.com).

Screenshots of the deployed application (dashboard, applications list, and
add application form) are shown at the
[top of this README](#-application-screenshots) and stored in
[docs/screenshots](docs/screenshots/).

## Code0 AI development experience

The following are specific activities completed in Code0, with local checks
performed against this repository:

1. **Project scaffold:** Code0 helped create the client/server npm workspaces,
   Vite and Tailwind entry files, environment examples, and ignore rules. I
   independently checked the manifests and installed workspace packages.
   **Outcome:** The repository has runnable client and server package
   structures; generated dependencies remain ignored.
2. **API and data model:** Code0 helped implement the Mongoose job schema,
   Express CRUD/statistics routes, and request validation. I independently ran
   the Jest/Supertest suite against the HTTP/controller behavior and directly
   checked schema validation. **Outcome:** The API contract is documented and
   validated, with its database-test limitation stated below.
3. **Dashboard workflows:** Code0 helped wire the dashboard and applications
   pages to the API service, including search, status filtering, sorting, and
   add/edit/delete interactions. I independently ran the client production
   build and backend tests. **Outcome:** The client generated production assets
   and backend tests passed; the tests do not replace a live-browser/MongoDB
   persistence check.
4. **Deployment path fixes:** Code0 helped trace the production CORS allowlist
   and API base-path configuration. I independently tested allowed and
   disallowed origins, API paths, and reran the backend suite and client build.
   **Outcome:** The allowlist keeps the Render frontend and local development
   origin explicit, and the client normalizes the API base to `/api`. These
   source changes were pushed to `main`.

See the [development activity log](docs/development-activities.md) for the
recorded implementation and verification details.

## Testing and validation

Run the backend tests and frontend production build:

```sh
npm test
npm run build
```

The backend tests cover the health response, CORS allowlist, CRUD, search and
sorting, statistics, invalid input, and schema rules. They use an isolated
in-memory model test double for HTTP/controller tests, **not a live MongoDB**.
MongoDB persistence and full browser workflows should also be checked against a
configured database and running client/server.

**Last recorded local verification:** 12 backend tests passed; the Vite
production build succeeded. On 2026-12-19, the deployed frontend returned
HTTP 200; the deployed API health, stats, and applications endpoints also
returned HTTP 200. At the time of the check, stats reported zero applications
and the applications endpoint returned an empty list. These HTTP checks confirm
the public endpoints responded; they do not independently verify browser
workflows or production database writes.

## Known limitations

- No authentication, account separation, or multi-user access controls
- No pagination or bulk import/export
- Automated API tests do not run against MongoDB; database persistence needs
  verification with a reachable MongoDB instance
- Hosting provider settings and live service behavior can change independently
  of this source checkout

## Future improvements

- Add authentication and per-user application ownership
- Add pagination and larger-list performance improvements
- Add integration tests against a temporary MongoDB instance where the test
  environment permits it
- Keep screenshots current and add a short product demo
- Add CI checks for tests, production build, and dependency updates
