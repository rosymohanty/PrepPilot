# PrepPilot

An AI-powered interview preparation platform. Upload your resume, add a job description, and get a personalised preparation report and a tailored resume.

## Features

- Register, log in and log out with JWT cookie authentication
- Upload a resume as a PDF (up to 3 MB)
- AI interview report with:
  - Match score
  - Technical and behavioral questions with suggested answers
  - Skill gaps with severity
  - Day-wise preparation plan
- Download an AI-tailored resume as a PDF

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, React Router, Axios, SCSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| AI | Google Gemini API, Zod |
| Other | JWT, bcryptjs, Multer, pdf-parse, Puppeteer |

## Getting Started

### Prerequisites

- Node.js
- A MongoDB database (for example, MongoDB Atlas)
- A Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/rosymohanty/preppilot.git
cd preppilot
```

### 2. Set up the backend

```bash
cd Backend
npm install
```

Create a `.env` file inside `Backend`:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
GOOGLE_GENAI_API_KEY=your_gemini_api_key
```

Start the server:

```bash
npm run dev
```

The backend runs on `http://localhost:3000`.

### 3. Set up the frontend

Open a second terminal in the project's root folder:

```bash
cd Frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Log in | Public |
| GET | `/api/auth/logout` | Log out | Public |
| GET | `/api/auth/get-me` | Get the current user | Private |
| POST | `/api/interview/` | Generate an interview report | Private |

## Author

**Rojalin Mohanty**

- GitHub: [rosymohanty](https://github.com/rosymohanty)
- LinkedIn: [rojalin-mohanty](https://www.linkedin.com/in/rojalin-mohanty-68a131319)
- Portfolio: [portfolio-two-blue-16.vercel.app](https://portfolio-two-blue-16.vercel.app/)
