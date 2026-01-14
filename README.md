
# Nexus-Dash: Scalable Web App with Intelligence Dashboard

Nexus-Dash is a modern, secure, and scalable Full-Stack Task Management application built with **Next.js 15**, **TailwindCSS**, and **MongoDB**. It features a robust JWT-based authentication system, real-time dashboard metrics, and a full CRUD interface for task management.

---

##  Key Features

###  Authentication & Security
- **JWT Authentication**: Secure session management using JSON Web Tokens stored in HTTP-only cookies.
- **Password Hashing**: Industry-standard encryption using `bcryptjs`.
- **Protected Routes**: Middleware-based route protection to prevent unauthorized access to the dashboard.

###  Dashboard & Intelligence
- **Real-time Metrics**: Dynamic calculation of Total, Pending, and Completed tasks using MongoDB aggregation.
- **User Profile**: Profile fetching and updating (GET/PATCH) functionality.
- **Responsive UI**: Sleek, dark-themed dashboard optimized for mobile and desktop using Tailwind CSS.

###  Task Management (CRUD)
- **Create**: Add new intelligence tasks with titles and status.
- **Read**: Fetch tasks dynamically for the logged-in user.
- **Update**: Toggle task status between 'pending' and 'completed'.
- **Delete**: Remove tasks permanently from the database.

---

##  Tech Stack

- **Frontend**: Next.js 15 (App Router), React, Tailwind CSS, Axios.
- **Backend**: Next.js API Routes (Node.js).
- **Database**: MongoDB (Mongoose ODM).
- **Icons & UI**: Lucide-react / Custom SVG Icons.

---

##  Installation & Setup

1. **Clone the Repository:**
   ```bash
   git clone [https://github.com/your-username/nexus-dash.git](https://github.com/your-username/nexus-dash.git)
   cd nexus-dash

```

2. **Install Dependencies:**
```bash
npm install

```


3. **Environment Variables:**
Create a `.env` file in the root directory and add the following:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

```


4. **Run Development Server:**
```bash
npm run dev

```


Open [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000) to view the app.

---

## 📑 API Documentation

A Postman collection is included in the project for easy testing:

* **Auth**: `/api/auth/register`, `/api/auth/login`, `/api/auth/logout`
* **User**: `/api/user` (GET/PATCH)
* **Tasks**: `/api/tasks` (GET/POST) & `/api/tasks/[id]` (PATCH/DELETE)

---

## 📈 Scalability for Production

To scale this application for a production environment, I would implement the following:

1. **Client-Side State Management**: Integrate **TanStack Query (React Query)** for efficient data fetching, caching, and optimistic UI updates.
2. **Schema Validation**: Use **Zod** for both client and server-side schema validation to ensure data integrity.
3. **Performance Optimization**: Implement **Redis** for session caching and database query optimization through indexing.
4. **Error Tracking**: Integrate **Sentry** for real-time error monitoring and logging in production.
5. **Rate Limiting**: Add API rate limiting to prevent brute-force attacks and ensure server stability.

---

## 📝 Author

**Jatin Arya** 

---
