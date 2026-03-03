This is a monorepo project with separate backend and frontend workspaces, managed with pnpm.
To install the project, run pnpm install from the root directory.
The backend uses MySQL, so you need to create a database and update the .env file with your database credentials.
To start both backend and frontend together, run pnpm dev; this will launch the backend on http://localhost:5000 and the frontend on http://localhost:3000. You can also run only the backend with pnpm --filter backend dev or only the frontend with pnpm --filter frontend dev.
