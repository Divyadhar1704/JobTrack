# JobTrack

JobTrack is a responsive MERN application for keeping job applications,
interviews, and offers organized in one place.

## Features

- Dashboard with application, in-progress, interview, and offer totals
- Create, view, update, and delete job applications
- Search by company, role, or location; filter by status and sort results
- Track company, role, location, job type, salary, application date, status,
  posting URL, description, notes, and interview date
- Responsive dashboard and application list, loading states, and API error feedback
- Express API validation backed by a Mongoose model

## Project structure

- `client/` — React, Vite, Tailwind CSS, Axios, and Lucide React frontend
- `server/` — Express API, Mongoose model, routes, and Jest/Supertest tests
- `docs/` — API reference, development activity log, and screenshot placeholders

## Requirements

- Node.js 20 or newer and npm
- MongoDB locally or a MongoDB connection string

## Getting started

Install the workspace dependencies:

```sh
npm install
```

In PowerShell, create local environment files:

```powershell
Copy-Item server\.env.example server\.env
Copy-Item client\.env.example client\.env
```

Set `MONGODB_URI` in `server\.env` if your MongoDB connection differs from the
local default. The client API URL defaults to `http://localhost:5000/api`.
Keep real `.env` files private; they are ignored by Git.

Run the API and frontend in separate terminals:

```sh
npm run dev:server
npm run dev
```

The API listens on `http://localhost:5000` and the Vite client on
`http://localhost:5173`. The server waits for a successful MongoDB connection
before listening.

## Build and tests

```sh
npm run build
npm test
```

Backend tests use an isolated model test double for the HTTP/controller layer
and validate the Mongoose schema directly. Run the application with a MongoDB
instance to verify persistence in your environment.

## Documentation

- [API reference](docs/api.md)
- [Development activity log](docs/development-activities.md)
- [Screenshot and demo placeholders](docs/screenshots/README.md)

## Current limitations

The application is a single-user local tracker: authentication, multi-user
accounts, pagination, and deployment configuration are not included.
