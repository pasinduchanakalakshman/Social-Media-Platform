import express from 'express';
import { engine } from 'express-handlebars';
import postRoutes from './routes/postRoutes.js';
import authRoutes from './routes/authRoutes.js';
import * as postService from './services/postService.js';

const app = express();

app.use(express.json());

// Expose the uploads directory publicly so browsers can render the images
app.use('/uploads', express.static('uploads'));

// Configure Handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './views');

// The main webpage route demonstrating Handlebars dynamic HTML rendering
app.get('/', (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 5;
  const posts = postService.getAllPosts(page, limit);

  res.render('home', { posts });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

export default app;
