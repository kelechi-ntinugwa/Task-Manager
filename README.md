# Task Manager App

A full-stack task management application built with a modern React client and a robust Node.js/Express server.

## Features

-   **User Authentication**: Secure registration and login using JWT and bcrypt.
-   **Task Management**: Create, read, update, and delete tasks.
-   **Responsive Design**: Built with Tailwind CSS for a seamless experience on desktop and mobile.
-   **Modern UI**: Clean and intuitive interface powered by React and Vite.
-   **RESTful API**: Well-structured backend API for data management.

## Tech Stack

### Client
-   **Framework**: [React](https://react.dev/)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Routing**: [React Router](https://reactrouter.com/)
-   **HTTP Client**: [Axios](https://axios-http.com/)

### Server
-   **Runtime**: [Node.js](https://nodejs.org/)
-   **Framework**: [Express](https://expressjs.com/)
-   **Database**: [SQLite](https://www.sqlite.org/) (via Prisma)
-   **ORM**: [Prisma](https://www.prisma.io/)
-   **Authentication**: JSON Web Tokens (JWT)

## Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or higher recommended)
-   npm (comes with Node.js)

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd task-manager-app
```

### 2. Server Setup

Navigate to the server directory and install dependencies:

```bash
cd server
npm install
```

Set up the database:

```bash
# Initialize the database schema
npx prisma migrate dev --name init
```

Start the server:

```bash
npm run dev
```

The server will start on `http://localhost:3000` (or the port defined in your environment).

### 3. Client Setup

Open a new terminal, navigate to the client directory, and install dependencies:

```bash
cd client
npm install
```

Start the development server:

```bash
npm run dev
```

The client will start on `http://localhost:5173` (default Vite port).

## API Documentation

The backend provides the following main endpoints:

-   `POST /api/auth/register`: Register a new user.
-   `POST /api/auth/login`: Authenticate a user.
-   `GET /api/tasks`: Fetch all tasks for the authenticated user.
-   `POST /api/tasks`: Create a new task.
-   `PUT /api/tasks/:id`: Update a task.
-   `DELETE /api/tasks/:id`: Delete a task.

## License

This project is licensed under the ISC License.
