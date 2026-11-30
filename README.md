# Divine Laundry

React + Vite frontend and Express API for Divine Laundry's services, pickup requests, contact form, and chat assistant.

## Run locally

Use two terminals from the project root.

### Frontend

```powershell
npm.cmd install
npm.cmd run dev
```

The Vite app is available at `http://localhost:5173`. The API URL defaults to `http://localhost:3000/api`; set `VITE_API_URL` in a root `.env` file only if the API is hosted elsewhere.

### Backend

```powershell
cd server
Copy-Item .env.example .env
npm.cmd install
npm.cmd run dev
```

The API listens on port `3000` by default. Configure these values in `server/.env`:

| Variable | Required | Purpose |
| --- | --- | --- |
| `PORT` | No | API port (defaults to `3000`) |
| `CLIENT_ORIGIN` | No | Comma-separated allowed browser origins (defaults to `http://localhost:5173`) |
| `GEMINI_API_KEY` | No | Gemini API key; without it, the chat uses its built-in, business-grounded responses |
| `CONTACT_EMAIL` | No | Contact-form recipient (defaults to `info@divinelaundry.in`) |
| `SMTP_HOST` | Yes for contact email | SMTP server hostname |
| `SMTP_PORT` | No | SMTP server port (defaults to `587`) |
| `SMTP_SECURE` | No | Set to `true` for implicit TLS (for example, port `465`) |
| `SMTP_USER` | Yes for contact email | SMTP authentication username and sender address |
| `SMTP_PASS` | Yes for contact email | SMTP password or provider app password |

Orders and contact submissions are saved as JSON in `server/data/` and are excluded from Git. The `GET /api/health` endpoint can be used to check server availability.
