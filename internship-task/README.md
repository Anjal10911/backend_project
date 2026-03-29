# Internship Task - Fullstack Task Manager

A secure, scalable REST API with Role-Based Access and a modern React frontend. Built for the PrimeTrade AI Backend Developer Intern assignment.

## Tech Stack
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Security:** JWT Authentication, bcryptjs, Helmet, CORS
- **Frontend:** React (Vite), Axios, React Router, Lucide React
- **API Docs:** Swagger UI

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB running locally or a MongoDB URI

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set environment variables (create a `.env` file if needed, defaults are provided in the repo):
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/internship_task
   JWT_SECRET=super_secret_jwt_key_2026
   ```
4. Start the server:
   ```bash
   npm run start
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## API Endpoints & Documentation
API Documentation is auto-generated and hosted using Swagger.
Once the backend is running, access the interactive docs at:
**[http://localhost:5000/api-docs](http://localhost:5000/api-docs)**

### Key Routes
- `POST /api/v1/auth/register` - Register user/admin
- `POST /api/v1/auth/login` - Login and get JWT
- `GET /api/v1/tasks` - Get tasks (Admin sees all, User sees theirs)
- `POST /api/v1/tasks` - Create task
- `PUT /api/v1/tasks/:id` - Update task
- `DELETE /api/v1/tasks/:id` - Delete task

## Scalability Approach
- **Modular architecture:** The backend is split into controllers, routes, and middleware, allowing easy migration to microservices.
- **Stateless Authentication:** JWT-based stateless authentication enables horizontal scaling across multiple servers without session stickiness.
- **Database Scaling:** MongoDB can be scaled horizontally using sharding and replication for high availability.
- **Caching:** Redis can be easily added as a middleware layer for caching frequently accessed data (e.g., global task stats).
- **Load Balancing:** Infrastructure can distribute traffic across multiple instances using Nginx, AWS ALB, or Kubernetes.
- **Observability:** Logging and monitoring can be integrated natively using tools like Winston, Datadog or Prometheus.

## Screenshots
*(Add placeholders here later)*
