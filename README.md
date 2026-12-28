# Moonlog

A period tracking website.

## Features so far

1. **Accounts:** sign up, sign in and sign out

## Built with

- **frontend:** React, TypeScript, Vite, Tailwind CSS
- **backend:** Node.js, Express, MongoDB (Mongoose), JWT login tokens

## Run it

You need Node.js 20.19 or newer and a MongoDB database, either on your computer or on MongoDB Atlas.

**Backend**

```bash
cd backend
npm install
npm run setup
npm run dev
```

`npm run setup` creates `backend/.env` with a random login key. If your database isn't on this computer, change `MONGO_URI` in that file before you start the server.

**Frontend**, in a second terminal

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173.

`backend/.env` holds private settings. Git ignores it, so don't add it by hand.

## Tests

With MongoDB running on this computer:

```bash
cd backend
npm test
```

## API

| Method | Address | What it does |
| --- | --- | --- |
| POST | `/api/auth/signup` | Create an account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Get the signed-in user |
| GET | `/api/health` | Check that the server is running |
