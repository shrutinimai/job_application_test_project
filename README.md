Job Application Tracker - Backend
This is the backend for a Job Application Tracker, a platform designed to help job seekers organize and track their job search. The focus of this repository is on the robust API that powers the application's core features, including user authentication, application logging, and data management.

Key Features
User Authentication & Profiles: Secure user registration, login, and profile management using JWT.

Job Application Logging: API endpoints for creating, retrieving, updating, and deleting job applications with detailed notes and statuses.

Company Information Management: Functionality to store and manage company profiles and job listings.

Application Progress Visualization: Endpoints to provide data for a dashboard, including statistics on application statuses and timelines.

Search and Filtering: APIs to search for applications by keywords and filter them by status or date.

Email Reminders: Integration with an email service (e.g., SendGrid) for follow-up notifications.

Technical Stack
Framework: Node.js, Express.js

Database: SQL (e.g., PostgreSQL, MySQL)

Authentication: JSON Web Tokens (JWT)

Email Service: SendGrid

API Documentation
The backend API is designed to be RESTful and is organized into key feature areas.

User Authentication and Profiles
POST /api/auth/register: Register a new user.

POST /api/auth/login: Authenticate a user and return a JWT.

GET /api/profile: Retrieve the authenticated user's profile.

PUT /api/profile: Update the authenticated user's profile.

Job Application Logging
POST /api/applications: Create a new job application.

GET /api/applications: Get a list of all job applications for the user.

GET /api/applications/:id: Retrieve a single job application by ID.

PUT /api/applications/:id: Update a specific job application.

DELETE /api/applications/:id: Delete a job application.

POST /api/applications/:id/notes: Add a note to a specific application.

Company Information Management
POST /api/companies: Add a new company profile.

GET /api/companies: Get a list of all saved companies.

GET /api/companies/:id: Retrieve a company profile by ID.

PUT /api/companies/:id: Update a company profile.

Application Progress & Search
GET /api/dashboard: Get dashboard statistics (e.g., count of applications by status).

GET /api/applications/search: Search for applications based on query parameters (e.g., /api/applications/search?q=developer).

GET /api/applications/filter: Filter applications based on status or date (e.g., /api/applications/filter?status=interviewed).

Getting Started
Prerequisites
Node.js installed on your machine.

An SQL database (e.g., a local PostgreSQL or MySQL instance).

Installation
Clone the repository:

git clone https://github.com/shrutinimai/job_application_test_project.git

Navigate to the project directory:

cd job_application_test_project

Install the dependencies:

npm install

Configuration
Create a .env file in the root directory.

Add your database connection string, JWT secret, and SendGrid API key.

PORT=4000
DATABASE_URL=ur_url
JWT_SECRET=your_jwt_secret_key
SENDGRID_API_KEY=your_sendgrid_api_key

Running the Server
To start the server in development mode:

npm run dev

To start the server in production:

npm start
