# API Endpoints

This document lists the backend API endpoints exposed by the project.

Base path for all endpoints: `/api/v1`

## Authentication

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/v1/auth/signup` | Public | Register a new user |
| POST | `/api/v1/auth/login` | Public | Log in a user |
| POST | `/api/v1/refresh/refresh` | Public | Refresh access token |
| POST | `/api/v1/logout/logout` | Authenticated | Log out the current user |
| GET | `/api/v1/verify/email` | Public | Verify user email |

## Profile

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/v1/profile/profile` | Authenticated | Get current user profile |
| PATCH | `/api/v1/profile/upade` | Authenticated | Update current user profile |

## Questions (User)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/v1/question/question` | Authenticated, User | Submit a question request |
| GET | `/api/v1/question/byIndex/:sessionId/:index` | Authenticated | Fetch a question by session and index |
| POST | `/api/v1/question/submit` | Authenticated, User | Submit an answer for a question |
| GET | `/api/v1/question/result/:sessionId` | Authenticated, User | Get the result for a session |
| GET | `/api/v1/question/card` | Public | Get practice card data |

## Questions (Admin)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/v1/question/admin/upload` | Authenticated, Admin | Upload a new question |
| PUT | `/api/v1/question/admin/update/:questionId` | Authenticated, Admin | Update an existing question |
| GET | `/api/v1/question/admin/read` | Authenticated, Admin | Read all questions |
| DELETE | `/api/v1/question/admin/delete/:questionId` | Authenticated, Admin | Delete a question |

## PDF

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/v1/pdf/upload` | Authenticated, Admin | Upload a PDF file and thumbnail |
| GET | `/api/v1/pdf/pdfs` | Public | Get all PDFs |
| DELETE | `/api/v1/pdf/:id` | Authenticated, Admin | Delete a PDF |
| PUT | `/api/v1/pdf/:id` | Authenticated, Admin | Update a PDF |

## Notes

- Some endpoints require a valid authentication token.
- Admin-only routes are protected by role-based authorization.
- Request bodies and query parameters should follow the validation rules defined in the project.
