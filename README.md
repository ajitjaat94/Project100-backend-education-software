# Project100 Education · Backend API

An Express and MongoDB API for an exam-preparation platform. It handles student accounts, practice sessions and results, plus question and PDF management for admins.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-30363D?style=flat-square&logo=express&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-157F55?style=flat-square&logo=mongodb&logoColor=white)

**[API reference](./API_ENDPOINTS.md)** · **[Companion React frontend](https://github.com/ajitjaat94/project100-ferntend-ui-education)** (GitHub access required)

## How it fits together

| Area | What the backend handles |
| --- | --- |
| Accounts | Sign-up, email verification, sign-in, token refresh, and profiles |
| Student practice | Serve questions for a practice session, accept answers, and return results |
| Admin content | Manage question banks and PDF study materials |

A typical student flow is **verify account → start a practice session → answer questions → review the result**. The API reference lists the routes and the authentication or role each one requires.

## Local development

Use a current Node.js LTS release, npm, and a MongoDB database. Use development credentials and data, not production credentials or real student records.

```bash
npm install
npm run dev
```

The development script runs `src/server.js` with Nodemon; use `npm start` to run the same entry point without the watcher. Configure the app's expected environment variables in a local `.env` file. In addition to the database and authentication secrets, the email verification and PDF upload flows need their respective mail-provider and Cloudinary configuration. Check the service configuration in the source for the exact key names. No credentials belong in Git.

Use the backend URL and port for your environment and point the companion frontend at its `/api/v1` base. To check the integration, start with a test account, then try one practice session end to end.

## Code map

| Path | Responsibility |
| --- | --- |
| `src/server.js` | Starts the process |
| `src/app.js` | Configures Express and mounts routes |
| `src/routes/` and `src/controller/` | API routes and request handling |
| `src/models/` | MongoDB models |
| `src/middlewares/` and `src/validations/` | Request checks and middleware |

## Checks

The current `npm test` script is a placeholder. For a manual smoke test, check sign-in, start a sample practice session, submit an answer, and confirm that the expected result is returned. See the [API reference](./API_ENDPOINTS.md) for the request paths.
