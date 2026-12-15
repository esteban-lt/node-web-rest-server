# Node Web REST Server

Express 5 server written in TypeScript. It serves the single page application in `public/` and exposes a REST API under `/api`.

## Requirements

- Node.js 20 or later
- npm

## Setup

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.template` to `.env` and adjust the values:

   | Variable      | Required | Default  | Description                                 |
   | ------------- | -------- | -------- | ------------------------------------------- |
   | `PORT`        | Yes      |          | Port the server listens on                  |
   | `PUBLIC_PATH` | No       | `public` | Folder with the static files (relative or absolute) |

## Scripts

| Command         | Description                                      |
| --------------- | ------------------------------------------------ |
| `npm run dev`   | Starts the server in watch mode with `tsx`       |
| `npm run build` | Cleans `dist/` and compiles TypeScript into it   |
| `npm start`     | Runs the compiled server from `dist/`            |

## Routes

| Route             | Description                                                   |
| ----------------- | ------------------------------------------------------------- |
| `GET /api/health` | Returns `{ "status": "ok" }`                                  |
| `/api/*`          | Unknown API routes return a JSON 404                          |
| `/*`              | Static files from `PUBLIC_PATH`; routes without an extension fall back to `index.html` |

## Native HTTP examples

`src/app.http.ts` and `src/app.http2.ts` serve `public/` on port 8080 using the native `http` and `http2` modules, without Express.

```bash
npx tsx src/app.http.ts
```

The HTTP/2 server needs a certificate in `keys/` (ignored by Git). To create a self-signed one:

```bash
mkdir keys
openssl req -x509 -newkey rsa:2048 -nodes -sha256 -days 365 -subj "/CN=localhost" -keyout keys/server.key -out keys/server.crt
npx tsx src/app.http2.ts
```

Then open `https://localhost:8080` and accept the browser warning.
