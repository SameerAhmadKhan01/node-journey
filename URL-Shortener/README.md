# URL Shortener API

A RESTful URL shortener backend service built with Node.js, Express, PostgreSQL, and Drizzle ORM, featuring JWT-based user authentication, Zod request validation, and NanoID short code generation.

---

## Tech Stack

| Category | Technology |
| --- | --- |
| **Runtime** | Node.js (ES Modules, `node:crypto`, `--watch`) |
| **Web Framework** | Express 5 |
| **Database** | PostgreSQL 17.4 (via Docker Compose) |
| **ORM & Migrations** | Drizzle ORM & Drizzle Kit (`drizzle-orm/node-postgres`) |
| **Database Driver** | `pg` (`node-postgres`) |
| **Authentication** | JSON Web Tokens (`jsonwebtoken`) & HMAC-SHA256 salted password hashing |
| **Validation** | Zod |
| **ID / Code Generation** | NanoID |
| **Environment Management** | `dotenv` |

---

## Dependencies

### Production Dependencies

| Package | Version | Purpose |
| --- | --- | --- |
| `express` | `^5.3.0` | HTTP server and routing |
| `drizzle-orm` | `^0.45.4` | Type-safe SQL ORM for PostgreSQL |
| `pg` | `^8.23.1` | PostgreSQL client driver |
| `jsonwebtoken` | `^9.0.3` | Signing and verifying JWT bearer tokens |
| `zod` | `^4.6.7` | Request body and token payload schema validation |
| `nanoid` | `^6.0.2` | Generating 6-character unique short URL codes |
| `dotenv` | `^18.0.10` | Loading environment variables from `.env` |
| `@types/pg` | `^8.23.1` | TypeScript type definitions for `pg` |

### Development Dependencies

| Package | Version | Purpose |
| --- | --- | --- |
| `drizzle-kit` | `^0.31.11` | Schema push (`db:push`) and database GUI (`db:studio`) |
| `@types/express` | `^4.17.25` | TypeScript type definitions for Express |
| `@types/node` | `^26.6.12` | TypeScript type definitions for Node.js |

---

## Project Structure

```text
URL-Shortener/
├── db/
│   └── index.js                # Drizzle + node-postgres database connection
├── middleware/
│   └── auth.middleware.js      # Bearer JWT parsing & route protection
├── models/
│   ├── index.js                # Re-exports all Drizzle table schemas
│   ├── url.model.js            # `urls` table schema
│   └── user.model.js           # `user` table schema
├── routes/
│   ├── url.route.js            # URL shortening, listing, deletion, and redirect routes
│   └── user.route.js           # User signup and login routes
├── services/
│   └── user.service.js         # User lookup helper (`getUserByEmail`)
├── utils/
│   ├── hash.js                 # Salted HMAC-SHA256 password hashing (`node:crypto`)
│   └── token.js                # JWT creation and verification helpers
├── validations/
│   ├── req.validation.js       # Zod schemas for signup, login, and shorten requests
│   └── token.validation.js     # Zod schema for JWT payload
├── docker-compose.yml          # PostgreSQL 17.4 container configuration
├── drizzle.config.js           # Drizzle Kit configuration
├── index.js                    # Express app entry point
└── package.json                # Project metadata, scripts, and dependencies
```

---

## Database Schema

- **`user`** (`models/user.model.js`):
  - `id` (`uuid`, primary key, auto-generated)
  - `first_name` (`varchar(55)`, not null)
  - `last_name` (`varchar(55)`, optional)
  - `email` (`varchar(255)`, unique, not null)
  - `password` (`text`, not null)
  - `salt` (`text`, not null)
  - `created_at`, `updated_at` (`timestamp`)
- **`urls`** (`models/url.model.js`):
  - `id` (`uuid`, primary key, auto-generated)
  - `code` (`varchar(155)`, unique, not null)
  - `user_id` (`uuid`, foreign key referencing `user.id`, not null)
  - `target_url` (`text`, not null)
  - `created_at`, `updated_at` (`timestamp`)

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root with the following variables:

```env
PORT=8000
DATABASE_URL=postgresql://postgres:admin@localhost:5432/postgres
JWT_SECRET=your_jwt_secret
```

### 3. Start PostgreSQL

Start the PostgreSQL 17.4 database using Docker Compose:

```bash
docker compose up -d
```

### 4. Push the Database Schema

```bash
npm run db:push
```

### 5. Run the Server

```bash
npm run dev
```

The server will start on `http://localhost:8000` (or the `PORT` defined in `.env`).

---

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| `npm run dev` | `node --watch index.js` | Starts the Express server in watch mode |
| `npm run db:push` | `drizzle-kit push` | Pushes Drizzle schema changes to PostgreSQL |
| `npm run db:studio` | `drizzle-kit studio` | Opens Drizzle Studio to inspect database tables |

---

## API Endpoints

### User Routes (`/user`)

| Method | Endpoint | Auth Required | Description |
| --- | --- | --- | --- |
| `POST` | `/user/signup` | No | Register a new user (`firstName`, `lastName`?, `email`, `password`) |
| `POST` | `/user/login` | No | Authenticate user (`email`, `password`) and return a JWT `token` |

### URL Routes (`/`)

| Method | Endpoint | Auth Required | Description |
| --- | --- | --- | --- |
| `POST` | `/shorten` | Yes (`Bearer <token>`) | Create a shortened URL (`url`, optional `shortCode`) |
| `GET` | `/codes` | Yes (`Bearer <token>`) | Retrieve all shortened URLs created by the authenticated user |
| `DELETE` | `/:id` | Yes (`Bearer <token>`) | Delete a shortened URL by its `id` (owned by the user) |
| `GET` | `/:shortCode` | No | Redirect to the original `targetURL` for the given `shortCode` |
