# EventNova — Obsidian Gold & Ivory Gold

Premium event booking and ticketing application using React, Vite, Express, MongoDB and Socket.IO. This revised source bundle contains the frontend, API, local database configuration, seed data, tests and documentation in one project.

## Quick start (Windows)

1. Install Node.js 22 LTS and Docker Desktop (with WSL 2 support). Open Docker Desktop and wait for it to be running. Internet access is needed to install npm packages and pull the MongoDB image.
2. Extract the entire ZIP into a normal folder (e.g. `C:\Projects\EventNova`). Open that folder.
3. Double-click `setup.bat`. It generates a unique local JWT secret, installs dependencies, starts MongoDB, seeds the sample data, runs unit tests and builds the frontend. Read any errors shown; the script stops on a failure.
4. Double-click `start.bat`. Open **http://localhost:5173**. Keep the terminal open.
5. With the app running, double-click `verify.bat` to execute unit tests, a production build and live API integration tests. Run this only against a disposable local development database; the integration suite creates QA users, events and bookings.

### Equivalent terminal commands

```powershell
npm run configure
npm install
docker compose up -d --wait --wait-timeout 180
npm run seed
npm run test
npm run build
npm run dev
```

In another terminal, run `npm run test:integration`. For a single production-style local server after building, run `npm start` and open http://localhost:4000 instead. The server serves the compiled React app if `client/dist` exists.

### Accounts (local seed only)

| Role | Email | Password |
|---|---|---|
| Customer | customer@eventnova.local | NovaLocal123! |
| Organizer | organizer@eventnova.local | NovaLocal123! |
| Administrator | admin@eventnova.local | NovaLocal123! |

Do not use these seed accounts in a public deployment. The seed does not overwrite existing passwords. `NOVA10` is a sample discount for the seeded organizer. All payments are simulated and no real credentials or money are requested.

### Database alternatives

Docker is the easiest reproducible setup. MongoDB must be a **replica set** because event creation, checkout, cancellation and other operations use transactions. If using MongoDB Atlas or a separately installed replica set, set `MONGO_URI` in `server/.env`, skip Docker, and run the remaining terminal commands. If a separate MongoDB server is already using port 27017, stop it or adjust the Compose port and connection URI. Do not expose the unauthenticated development replica set to the internet.

### Password recovery

The local `.env` uses `RESET_DELIVERY=console`: request a password reset, retrieve the one-time token from the private API terminal, then enter it on the Reset Password screen. This is strictly for local development. A production email delivery provider is not included; do not enable console token delivery in production.

## Demonstration

- Customer: browse/filter events, select a seat, review server-calculated price, use optional discount, choose simulated payment, confirm, download individual/all PDF tickets, view favorites and notifications.
- Use a second browser profile with another customer account to verify the five-minute seat hold blocks concurrent customers. Refresh and verify release after expiry.
- Organizer: create a venue with seating sections, create event, submit for approval, manage available/accessible seats, discounts, event schedules, attendee bookings, QR check-in and reports.
- Admin: approve/reject events, suspend accounts, manage categories, view filtered database-derived analytics, payment records, audit logs and contact messages.
- QR camera access needs localhost or HTTPS and permission. Use the manual ticket ID when camera access is unavailable.
- Both themes are available from the global header and persist across visits. Event posters are original CSS artwork by default; upload your own authorized image when creating/editing an event.

## Verification status (read before submission)

See `docs/Verification.md` for the complete 43-section requirements review and exact test status. Seven dependency-free domain tests passed; all JavaScript files passed Node syntax checking and both JSX modules passed TypeScript JSX parsing. Full build and integration execution could not run here: npm registry DNS failed, Vite was not installed, and MongoDB/Docker were absent. The integration attempt failed at the initial health request because there was no running API. This is **not** a certification of zero defects or full requirement compliance. Run setup and verify locally before submitting. Review the explicit partial/omitted features in the verification report.

## GitHub

Create a new empty repository named EventNova in your GitHub account. Then from the project directory:

```powershell
git init
git add .
git commit -m "Implement EventNova full-stack event booking platform"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

No repository has been created or pushed on your behalf. `.env`, `node_modules` and build artifacts are ignored. Keep secrets private.
