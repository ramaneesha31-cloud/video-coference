Quick steps to run:

1. Server:
   - Copy server/.env.example to server/.env and set MONGO_URI and JWT_SECRET
   - cd server
   - npm install
   - npm start

2. Client:
   - cd client
   - npm install
   - npm start

Notes:
- This is a starter implementation. You should secure JWT usage in the client, handle token refresh, and production build properly.
