# CareLink Hospital Information System (frontend)

Vite + React + Tailwind CSS. Three logins: patient, doctor, admin (finance and pharmacy staff).

## Run

    npm install
    npm run dev

## Demo logins

| Role | Email | Password |
|---|---|---|
| Patient | patient@demo.com | patient123 |
| Doctor | doctor@demo.com | doctor123 |
| Admin (all access) | admin@demo.com | admin123 |
| Admin (finance only) | finance@demo.com | finance123 |
| Admin (pharmacy only) | pharmacy@demo.com | pharmacy123 |

## How it works

- Data lives in the browser (localStorage key `his_db_v1`), seeded from `src/data/*.json`.
  Delete that key in DevTools to reset the demo.
- All data access goes through `src/services/*`. When your backend is ready, replace the
  mock `db` calls in each service with calls to the axios instance in `services/api.js`.
- A doctor can be booked only when attendance is "Present" and they are marked available today.
- Doctor marks a visit "Consulted" or "No-show" (appointment becomes "Cancelled").
  Booked appointments from earlier days are cancelled automatically.
- A consulted visit creates a pending invoice for the finance desk.
