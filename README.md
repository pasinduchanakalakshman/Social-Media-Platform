# Social Media Platform (Express.js Lab)

A simple social media backend built with Express.js.

This lab project includes:
- JWT-based login authentication
- CRUD APIs for posts
- Image upload support with Multer
- A basic Handlebars homepage to render posts

## Tech Stack

- Node.js
- Express.js
- JSON Web Token (jsonwebtoken)
- Multer
- Express Handlebars
- Nodemon (development)

## Project Structure

```text
src/
  app.js
  server.js
  controllers/
    authController.js
    postController.js
  middleware/
    authMiddleware.js
    uploadMiddleware.js
  routes/
    authRoutes.js
    postRoutes.js
  services/
    postService.js
    userService.js
uploads/
views/
  home.handlebars
  layouts/
    main.handlebars
```

## Prerequisites

- Node.js 18+ (recommended)
- npm

## Installation

```bash
npm install
```

## Run the App

### Development mode (with auto-restart)

```bash
npm run dev
```

### Production mode

```bash
npm start
```

Server runs on:
- http://localhost:3000

## Authentication

Login endpoint:
- POST /api/auth/login

Sample lab users (hardcoded in src/services/userService.js):
- username: Chanaka, password: password1234
- username: testuser, password: mypasswordtset

Example login request:

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"Chanaka","password":"password1234"}'
```

A successful response returns a JWT token:

```json
{
  "message": "Login successful",
  "token": "<jwt-token>"
}
```

Use the token for protected endpoints:

```http
Authorization: Bearer <jwt-token>
```

## API Endpoints

### Public

- GET /api/posts - Get paginated posts
  - Query params: page (default 1), limit (default 10)
- GET /api/posts/:id - Get a post by ID

### Protected (requires JWT)

- POST /api/posts - Create a new post
  - Supports multipart/form-data with field image for uploads
  - Body fields: title, content
- PUT /api/posts/:id - Update a post
- DELETE /api/posts/:id - Delete a post

## Example Requests

### Create post (JSON only)

```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Authorization: Bearer <jwt-token>" \
  -H "Content-Type: application/json" \
  -d '{"title":"My first post","content":"Hello world"}'
```

### Create post with image

```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Authorization: Bearer <jwt-token>" \
  -F "title=Post with image" \
  -F "content=Image upload test" \
  -F "image=@./example.jpg"
```

### Get posts (pagination)

```bash
curl "http://localhost:3000/api/posts?page=1&limit=5"
```

## Notes

- Post data is stored in memory (src/services/postService.js), so restarting the server clears all posts.
- JWT secret is hardcoded in src/controllers/authController.js for lab/demo purposes.
- Uploaded files are saved to the uploads/ folder and served at /uploads/<filename>.

## Future Improvements

- Move hardcoded users/posts into a database.
- Store secrets in environment variables (.env) instead of source code.
- Add request validation and better error handling.
- Add automated tests for routes and services.
