# Event Ticket Booking System

A full-stack Event Ticket Booking System built using the MERN stack. The application allows users to explore upcoming events, authenticate securely, book tickets, and manage their bookings. It also provides administrative functionality for managing events and users.

## Live Demo

- **Deployed Website URL:** https://frontend-grace-2362.vercel.app/home
- **Frontend:** [https://frontend-grace-2362.vercel.app/home](https://frontend-grace-2362.vercel.app/home)
- **Backend API:** [https://tdd-kata-event-ticket-booking-syste.vercel.app/](https://tdd-kata-event-ticket-booking-syste.vercel.app/)

## Project Overview

The Event Ticket Booking System is a web application designed to simplify the process of discovering events and booking tickets online.

The application consists of two main parts:

- **Frontend:** A responsive React application that provides the user interface for customers and administrators.
- **Backend:** A RESTful API built with Node.js and Express.js that handles authentication, event management, bookings, and database operations.

MongoDB is used to store application data, and Mongoose is used for database modeling and interaction.

## Features

### User Features

- User registration and login.
- Secure authentication using JWT.
- Browse available and upcoming events.
- View event details.
- Search and explore events.
- Book event tickets based on seat availability.
- View personal booking history.
- Cancel eligible bookings.
- View booking-related information.

### Admin Features

- Admin dashboard.
- Manage events.
- Add, update, and delete events.
- View and manage registered users.
- View booking information.
- Monitor event and booking data.

### Technical Features

- RESTful API architecture.
- MongoDB database integration using Mongoose.
- Password hashing and authentication.
- JWT-based authorization.
- Axios-based frontend and backend integration.
- Environment-based configuration.
- CORS configuration for frontend/backend communication.
- Responsive frontend interface.
- Deployment using Vercel.

## Technology Stack

### Frontend

| Technology   | Purpose                             |
| ------------ | ----------------------------------- |
| React.js     | Building the user interface         |
| Vite         | Frontend development and build tool |
| JavaScript   | Application logic                   |
| Tailwind CSS | Styling and responsive design       |
| React Router | Client-side navigation              |
| Axios        | HTTP requests to backend APIs       |
| Lucide React | Icons                               |

### Backend

| Technology     | Purpose                          |
| -------------- | -------------------------------- |
| Node.js        | JavaScript runtime               |
| Express.js     | Backend framework                |
| MongoDB        | NoSQL database                   |
| Mongoose       | Database modeling and queries    |
| JSON Web Token | Authentication and authorization |
| bcryptjs       | Password hashing                 |
| CORS           | Cross-origin resource sharing    |
| dotenv         | Environment variable management  |

### Deployment

- Vercel – Frontend hosting.
- Vercel – Backend API hosting.
- MongoDB Atlas – Cloud database hosting.

## Project Structure

```text
Event-Ticket-Booking-System/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── controller/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   │
│   │   ├── app.js
│   │   ├── server.js
│   │   └── index.js
│   │
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── assets/
│   │   └── ...
│   │
│   ├── package.json
│   ├── .env.example
│   └── vercel.json
│
├── prompts/
│   └── AI conversation history files
│
├── docs/
│   └── screenshots/
│
└── README.md
```

*The structure above is representative. Update folder and file names to match the final repository.*

## Prerequisites

Make sure the following are installed:

- Node.js (LTS recommended)
- npm
- MongoDB Atlas account or an accessible MongoDB instance
- Git
- A code editor such as Visual Studio Code

## Installation and Local Setup

Clone the repository:

```bash
git clone <YOUR_PUBLIC_GITHUB_REPOSITORY_URL>
```

Navigate to the project:

```bash
cd Event-Ticket-Booking-System
```

### 1. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=8003
MONGO_DB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Replace the placeholder values with your actual configuration.

Start the backend development server:

```bash
npm run dev
```

If your project does not have a development script, use:

```bash
node src/server.js
```

The backend should start at:

```text
http://localhost:8003
```

Test the backend health endpoint:

```text
GET http://localhost:8003/
```

Expected response:

```json
{
  "success": true,
  "message": "Event Ticket Booking API is running"
}
```

### 2. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:8003/api
```

Start the frontend development server:

```bash
npm run dev
```

The frontend should be available at:

```text
http://localhost:5173
```

### 3. Production Build

To generate the frontend production build:

```bash
cd frontend
npm run build
```

Vite generates the production-ready files inside the `dist/` directory.

## API Documentation

The backend exposes RESTful API endpoints under the following route prefixes:

| Module         | Base Endpoint  | Description                           |
| -------------- | -------------- | ------------------------------------- |
| Authentication | `/api/auth`    | Registration and login                |
| Events         | `/api/event`   | Event management and event retrieval  |
| Bookings       | `/api/booking` | Ticket booking and booking management |

### Important Event Endpoint

| Method | Endpoint              | Description              |
| ------ | --------------------- | ------------------------ |
| GET    | `/api/event/upcoming` | Retrieve upcoming events |

All API endpoints are served through the backend base URL.

Example:

```text
GET /api/event/upcoming
```

For complete endpoint details, refer to the backend route files.

## Screenshots

Add screenshots of the final working application in:

```text
docs/screenshots/
```

Suggested screenshots:

| Screenshot            | Description                                       |
| --------------------- | ------------------------------------------------- |
| `home.png`            | Home page displaying available or upcoming events |
| `event-details.png`   | Event details page                                |
| `register.png`        | User registration page                            |
| `login.png`           | User login page                                   |
| `booking.png`         | Ticket booking workflow                           |
| `my-bookings.png`     | User booking history                              |
| `admin-dashboard.png` | Admin dashboard                                   |
| `manage-events.png`   | Event management interface                        |
| `manage-users.png`    | User management interface                         |

Embed the screenshots below after adding the actual image files.

### Home Page



### Event Details



### User Authentication



### Ticket Booking



### My Bookings



### Admin Dashboard



### Event Management



## Testing and Test Report

Testing is important to verify that the application's functionality works as expected.

The following areas should be tested before submission:

| Test Case             | Expected Result                                      | Actual Result        |
| --------------------- | ---------------------------------------------------- | -------------------- |
| User registration     | User account is created successfully                 | Update after testing |
| User login            | Valid credentials authenticate the user              | Update after testing |
| Invalid login         | Appropriate error is returned                        | Update after testing |
| Fetch upcoming events | Upcoming events are retrieved                        | Update after testing |
| View event details    | Correct event information is displayed               | Update after testing |
| Create event (Admin)  | Event is created successfully                        | Update after testing |
| Update event (Admin)  | Event information is updated                         | Update after testing |
| Delete event (Admin)  | Event is deleted successfully                        | Update after testing |
| Book tickets          | Booking is created and available seats are updated   | Update after testing |
| View my bookings      | User's bookings are displayed                        | Update after testing |
| Cancel booking        | Eligible booking is cancelled and seats are restored | Update after testing |
| Unauthorized access   | Protected operations reject unauthorized requests    | Update after testing |

### Test Execution

Run the backend test suite, if configured:

```bash
cd backend
npm test
```

Run the frontend production build:

```bash
cd frontend
npm run build
```

### Test Summary

Update this section with actual execution results before submission:

- Total automated tests: [Enter count]
- Passed: [Enter count]
- Failed: [Enter count]
- Skipped: [Enter count]
- Manual test status: [Pass/Fail and details]

**Note:** Do not report a test as passed unless you have actually executed and verified it.

## My AI Usage

AI tools were used as development assistants during the implementation of this project. They helped with understanding requirements, exploring implementation approaches, debugging, and improving development efficiency. The generated suggestions were reviewed and adapted during implementation.

### AI Tools Used

**1. ChatGPT**

ChatGPT was used throughout development for:

- Understanding the project requirements and breaking them into manageable tasks.
- Generating initial backend controller and route boilerplate.
- Discussing REST API structures and request/response handling.
- Understanding MongoDB and Mongoose integration.
- Implementing and reviewing authentication-related logic.
- Debugging backend and frontend integration issues.
- Understanding deployment configuration and resolving Vercel deployment errors.
- Reviewing code and improving error handling.
- Preparing Git commit messages and project documentation.

**2. Google Gemini**

Google Gemini was used as an additional AI assistant during development for:

- Exploring UI implementation ideas.
- Reviewing interface structure and design approaches.
- Brainstorming solutions to development problems.

*Keep this section only if these tools accurately reflect the tools used during your assessment.*

### How AI Was Used in the Development Workflow

AI assistance was used in specific development tasks rather than treating generated code as a finished solution.

Examples of the development workflow:

1. **Requirement Understanding:** Used AI assistance to break down the assessment requirements into backend, frontend, authentication, event management, and booking tasks.

2. **Backend Development:** Used AI-generated initial boilerplate for controllers, routes, and database-related code, then reviewed and adapted it to the project's requirements.

3. **Frontend Development:** Used AI suggestions to explore component structures, page layouts, and API integration approaches.

4. **Debugging:** Shared actual error messages and code snippets to understand issues such as API failures, database connection errors, CORS configuration, and deployment problems.

5. **Deployment:** Used AI assistance to understand environment variables, production API URLs, Vercel configuration, and MongoDB Atlas connectivity.

6. **Documentation:** Used AI assistance to organize the README and explain the project setup and development workflow.

### Reflection on AI Usage

Using AI tools improved my development workflow by helping me understand unfamiliar implementation details, explore alternative solutions, and debug issues more efficiently.

However, AI-generated code was not treated as automatically correct. I reviewed the suggestions, adapted them to the existing project structure, and tested the implementation during development.

One important learning experience was deploying the application. The frontend initially attempted to communicate with a local backend address, which caused mixed-content and network errors in production. Further debugging helped identify the incorrect API configuration and a MongoDB connection issue in the deployed backend.

This reinforced the importance of understanding the complete application flow, including frontend configuration, backend execution, environment variables, and database connectivity.

Overall, AI acted as a development assistant and learning resource. The implementation, integration, debugging, and verification of the application remained part of my development process.

### Interview Discussion

I am prepared to explain:

- Which AI tools were used and why.
- Which parts of the project received AI assistance.
- How generated suggestions were reviewed and modified.
- Challenges encountered while integrating the frontend and backend.
- How deployment and database connection issues were diagnosed.
- What I learned from using AI responsibly during software development.

## AI Conversation History

As required by the assessment, the `prompts/` directory contains the AI conversation histories associated with the development of this project.

The original conversation exports should be included without summarizing, editing, or converting them.

If a tool does not provide an export option, its complete conversation history should be saved in an appropriate file format, with the tool identified.

Sensitive information such as passwords, API keys, database credentials, and personal information must be redacted before submission.

```text
prompts/
├── chatgpt-session-1.md
├── chatgpt-session-2.md
├── chatgpt-session-3.md
└── ...
```

*The filenames above are examples. Include every actual assessment-related session and preserve the original exported content.*

## Deployment

The application is deployed using Vercel.

### Frontend Deployment

- Platform: Vercel
- Framework: React + Vite
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_URL`

### Backend Deployment

- Platform: Vercel
- Runtime: Node.js
- Database: MongoDB Atlas
- Environment variables: `MONGO_DB_URL`, `JWT_SECRET`

The frontend communicates with the deployed backend using the configured production API URL.

## Future Improvements

- Add automated unit and integration test coverage.
- Improve API documentation with Swagger/OpenAPI.
- Add pagination and advanced event filtering.
- Improve booking confirmation and notification workflows.
- Add more comprehensive administrative analytics.
- Enhance application security and monitoring.

## Author

**Amanjyot Singh Solar**

- GitHub: https://github.com/amanjyotsingh2006
- Project Repository: https://github.com/amanjyotsingh2006/TDD-Kata---Event-Ticket-Booking-System

---

**Built as part of the Event Ticket Booking System assessment.**
