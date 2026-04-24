# RBAC Secure Hub - High Density Theme

This project is a full-stack React application with an Express backend, featuring Role-Based Access Control (RBAC) and a "High Density" design theme.

## Features
- **Session-Based Authentication**: Custom login flow with role determination.
- **Role-Based Access Control**: Different dashboards and UI elements for `USER` and `ADMIN`.
- **High Density Theme**: A professional, data-rich UI designed for efficiency.
- **Vite + React 19**: Modern frontend stack.
- **Express Backend**: API routes with basic authentication middleware.

## Prerequisites
- **Node.js**: Version 18 or later.
- **npm** or **pnpm**.

## Local Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   This project uses a hybrid Vite/Express setup. The `npm run dev` command starts the Express server which proxies the Vite frontend.
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`.

3. **Demom Credentials**:
   - **Admin User**: `admin_user` (Password: any)
   - **Regular User**: `demo_user` (Password: any)

## Build for Production

1. **Build Frontend**:
   ```bash
   npm run build
   ```

2. **Start Production Server**:
   ```bash
   NODE_ENV=production node server.ts
   ```

## Folder Structure
- `server.ts`: Express backend entry point and Vite middleware controller.
- `src/`: React frontend source code.
  - `components/`: UI components (Layout, Dashboards, Login).
  - `App.tsx`: Routing and PrivateRoute logic.
  - `index.css`: Tailwind CSS and High Density theme variables.
- `package.json`: Project dependencies and scripts.
