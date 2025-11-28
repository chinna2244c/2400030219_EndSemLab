# React Protected Dashboard

This project is a simple React application that implements a protected dashboard using React Router. It includes a login page and a dashboard page, with access to the dashboard restricted to authenticated users.

## Features

- **Login Page**: A form for user authentication.
- **Dashboard Page**: A protected page that displays content only accessible to authenticated users.
- **Protected Route**: A component that checks if a user is authenticated before allowing access to the dashboard.
- **Custom Hook**: A hook to manage authentication state and provide login/logout functionality.

## Getting Started

### Prerequisites

- Node.js and npm installed on your machine.

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd react-protected-dashboard
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application

To start the application, run:
```
npm start
```
This will start the development server and open the application in your default web browser.

### Project Structure

```
react-protected-dashboard
├── src
│   ├── index.tsx
│   ├── App.tsx
│   ├── pages
│   │   ├── Login.tsx
│   │   └── Dashboard.tsx
│   ├── components
│   │   └── ProtectedRoute.tsx
│   ├── services
│   │   └── auth.ts
│   ├── hooks
│   │   └── useAuth.ts
│   ├── types
│   │   └── index.ts
│   └── styles
│       └── app.css
├── public
│   └── index.html
├── package.json
├── tsconfig.json
└── README.md
```

## License

This project is licensed under the MIT License.