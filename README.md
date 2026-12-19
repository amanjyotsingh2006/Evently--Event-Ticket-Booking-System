# Event Ticket Booking System

A full-stack event ticket booking application developed using the **MERN stack (MongoDB, Express.js, React.js, and Node.js)**. It allows users to explore upcoming events, view event details, book tickets, and manage their bookings. It also provides an admin dashboard to manage events, users, and bookings.

I developed this project to build practical experience in full-stack development, REST API integration, authentication, database management, and deploying a complete web application.

## Live Demo

- **Live Application:** [Evently - Event Ticket Booking System](https://frontend-grace-2362.vercel.app/home)
- **Backend API:** [Evently Backend](https://tdd-kata-event-ticket-booking-syste.vercel.app/)

## Features

### User Features

- User registration and login.
- Secure authentication using JSON Web Tokens (JWT).
- Browse upcoming and available events.
- View detailed event information.
- Search for events.
- Book tickets according to available seat capacity.
- View personal booking history.
- Cancel eligible bookings.
- Access booking details.

### Admin Features

- Dedicated admin dashboard.
- Create, update, and delete events.
- Manage registered users.
- View booking information.
- Monitor event and booking data.

### Additional Features

- RESTful API architecture.
- Password hashing using bcryptjs.
- Protected routes and role-based authorization.
- MongoDB database integration using Mongoose.
- Axios-based frontend and backend communication.
- Environment-based configuration.
- Responsive user interface.
- Separate frontend and backend deployments.

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Building the user interface |
| Vite | Development and build tool |
| JavaScript | Application logic |
| Tailwind CSS | Styling and responsive layouts |
| React Router | Client-side navigation |
| Axios | API communication |
| Lucide React | Icons |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | Database modeling and operations |
| JSON Web Token | Authentication and authorization |
| bcryptjs | Password hashing |
| CORS | Cross-origin resource sharing |
| dotenv | Environment variable management |

### Deployment

- **Vercel:** Frontend hosting.
- **Vercel:** Backend API hosting.
- **MongoDB Atlas:** Cloud database.

## Project Structure

```text
Event-Ticket-Booking-System/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controller/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   ├── server.js
│   │   └── index.js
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
│   ├── package.json
│   ├── .env.example
│   └── vercel.json
│
├── docs/
│   └── screenshots/
│
└── README.md
```

*This is a high-level overview of the project structure.*

## Getting Started

Follow these steps to run the application locally.

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS version recommended)
- npm
- Git
- MongoDB Atlas account or a local MongoDB instance
- A code editor such as Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/amanjyotsingh2006/TDD-Kata---Event-Ticket-Booking-System.git
cd Event-Ticket-Booking-System
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=8003
MONGO_DB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Add your MongoDB connection string and a secure JWT secret.

Start the backend server:

```bash
npm run dev
```

If the development script is not configured, use:

```bash
node src/server.js
```

The backend will run at:

```text
http://localhost:8003
```

**Verify the backend**

Send a GET request to:

```text
http://localhost:8003/
```

Expected response:

```json
{
  "success": true,
  "message": "Event Ticket Booking API is running"
}
```

### 3. Frontend Setup

Open a separate terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:8003/api
```

Start the frontend:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

### 4. Build for Production

To create the production build:

```bash
npm run build
```

The generated production files will be available in the `dist/` directory.

## API Overview

The backend exposes RESTful API endpoints for authentication, event management, and ticket bookings.

| Module | Base Endpoint | Description |
|---|---|---|
| Authentication | `/api/auth` | User registration and login |
| Events | `/api/event` | Event retrieval and management |
| Bookings | `/api/booking` | Ticket booking and management |

### Important Event Endpoint

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/event/upcoming` | Retrieve upcoming events |

The API uses authentication middleware to protect routes that require a logged-in user or administrator.

For more implementation details, refer to the route files inside `backend/src/routes/`.

## Application Screenshots

Screenshots of the application can be found in the `docs/screenshots/` directory.

### Home Page

![Home Page](docs/screenshots/home.png)

### Event Details

![Event Details](docs/screenshots/event-details.png)

### User Registration and Login

![Registration](docs/screenshots/register.png)

![Login](docs/screenshots/login.png)

### Ticket Booking

![Ticket Booking](docs/screenshots/booking.png)

### My Bookings

![My Bookings](docs/screenshots/my-bookings.png)

### Admin Dashboard

![Admin Dashboard](docs/screenshots/admin-dashboard.png)

### Event Management

![Manage Events](docs/screenshots/manage-events.png)

## Testing

I identified the following important scenarios for validating the application's functionality:

| Test Scenario | Expected Behaviour |
|---|---|
| User registration | A new user account is created |
| User login | Valid credentials authenticate the user |
| Invalid login | An appropriate error is returned |
| Fetch upcoming events | Available upcoming events are retrieved |
| View event details | Correct event information is displayed |
| Create event | An administrator can create an event |
| Update event | An administrator can update event information |
| Delete event | An administrator can delete an event |
| Book tickets | A booking is created and available seats are updated |
| View bookings | A user can view their booking history |
| Cancel booking | An eligible booking is cancelled and seats are restored |
| Unauthorized access | Protected operations reject unauthorized requests |

### Build Verification

The frontend production build can be checked using:

```bash
cd frontend
npm run build
```

If automated tests are configured in the backend, they can be executed using:

```bash
cd backend
npm test
```

*Automated test results should be added here after running the test suite. The scenarios above describe the intended validation coverage and are not a claim that every test has passed.*

## My Development Experience

Building this project gave me hands-on experience with the complete full-stack development process.

Some of the key areas I worked on include:

- Structuring a backend application using Node.js and Express.js.
- Creating REST APIs for authentication, events, and bookings.
- Connecting the backend to MongoDB using Mongoose.
- Implementing JWT authentication and protected routes.
- Integrating frontend components with backend APIs using Axios.
- Managing user and administrator functionality.
- Configuring environment variables for local development and production.
- Deploying the frontend and backend separately.

### Challenges and Learnings

One of the main challenges I encountered was deploying the application and making sure the frontend communicated correctly with the production backend.

During deployment, I faced issues involving incorrect API URLs, mixed-content requests, CORS configuration, and MongoDB connectivity.

I investigated these issues by checking browser console errors, reviewing backend logs, verifying environment variables, and correcting the deployment configuration.

Resolving these problems helped me understand that successful deployment involves more than simply hosting the frontend and backend. Both services, their configurations, and their database connections must work together correctly.

## My AI Usage

I used **ChatGPT** as a development assistant while working on this project.

It helped me with:

- Understanding requirements and breaking the project into smaller tasks.
- Exploring backend controller, route, and API implementation approaches.
- Understanding MongoDB and Mongoose operations.
- Working through authentication and authorization logic.
- Debugging frontend and backend integration issues.
- Understanding deployment configuration and resolving errors.
- Improving code readability and error handling.
- Preparing technical documentation.

AI-generated suggestions were reviewed and adapted to the project's requirements and existing code structure. I also used error messages and actual implementation details to investigate issues rather than relying on suggestions without verification.

Using AI helped me learn unfamiliar concepts and explore solutions more efficiently, while the development, integration, debugging, and verification process gave me practical experience with the application.

## Future Improvements

Some improvements I would like to explore in future versions include:

- Adding automated unit and integration tests.
- Integrating Swagger/OpenAPI for API documentation.
- Implementing pagination and more advanced event filtering.
- Adding booking confirmation notifications.
- Improving administrative analytics.
- Introducing additional application monitoring and security improvements.

## Author

**Amanjyot Singh**

- **GitHub:** [amanjyotsingh2006](https://github.com/amanjyotsingh2006)
- **Project Repository:** [Event Ticket Booking System](https://github.com/amanjyotsingh2006/TDD-Kata---Event-Ticket-Booking-System)

---

*Developed as a full-stack project using the MERN stack.*
