# Auth Context App

A lightweight and robust React application demonstrating authentication state management using React Context API and Hooks. It features protected routing, user session persistence via Local Storage, and a modern React 19 setup.

## ✨ Features

- **Centralized Authentication State**: Managed via React's `Context API` (`AuthContext`).
- **Custom React Hooks**: Simplified context consumption using the `useAuth` hook.
- **Protected Routes**: Secure dashboard access using `react-router-dom` guarding against unauthenticated access.
- **Persistent Sessions**: JWT tokens and user data are stored in `localStorage` to maintain sessions across browser reloads.
- **Clean Architecture**: Separation of concerns with dedicated folders for contexts, hooks, pages, and components.

## 🛠️ Technology Stack

- **React SDK**: React 19.x
- **Routing**: React Router DOM v7.x
- **State Management**: React Context API
- **Build Tool**: Create React App (react-scripts)

## 📂 Project Structure

```text
src/
├── components/   # Reusable UI components (e.g., Header)
├── context/      # Context providers (e.g., AuthContext.js)
├── hooks/        # Custom React hooks (e.g., useAuth.js)
├── pages/        # Route components (e.g., Login, Dashboard)
├── App.js        # Main application component & Routing setup
└── index.js      # Application entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js installed on your local machine.

### Installation

1. Clone the repository or download the source code.
2. Navigate to the project directory:

   ```bash
   cd auth-context-app
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

### Running the Application

To start the development server, run:

```bash
npm start
```

The app will typically be available at [http://localhost:3000](http://localhost:3000) in your browser.

## 📄 Key Concepts

### `AuthContext`
Provides the core state (`user`, `token`, `isAuthenticated`, `loading`) and methods (`login`, `logout`) to the entire application. It also handles retrieving stored credentials from `localStorage` on initial load.

### `useAuth` Custom Hook
A cleanly abstracted way for any component to access the authentication state without needing to use `useContext(AuthContext)` directly everywhere.

### Protected Routing
The dashboard route in `App.js` checks the `isAuthenticated` boolean. If `true`, the user accesses the `<Dashboard />`. If `false`, they are seamlessly redirected back to the login screen using `<Navigate to="/" />`.

## 📜 License

This project is open-source and ready to be used as a boilerplate for your next React application.
