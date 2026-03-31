import * as postService from '../services/postService.js';

export const getPosts = (req, res) => {
    // Parse query parameters from the URL, defaulting to page 1 and limit 10
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    
    const paginatedPosts = postService.getAllPosts(page, limit);
    res.status(200).json(paginatedPosts);
};

export const getPost = (req, res) => {
    const post = postService.getPostById(req.params.id);
    
    if (!post) {
        return res.status(404).json({ message: 'Post not found' });
    }
    
    res.status(200).json(post);
};

export const createPost = (req, res) => {
    const { title, content } = req.body;
    
    // If an image was uploaded via multer, its file info is parsed in req.file
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
    
    const postData = { title, content, imageUrl };
    const newPost = postService.createPost(postData);
    res.status(201).json(newPost);
};

export const updatePost = (req, res) => {
    const updatedPost = postService.updatePost(req.params.id, req.body);
    
    if (!updatedPost) {
        return res.status(404).json({ message: 'Post not found' });
    }
    
    res.status(200).json(updatedPost);
};

export const deletePost = (req, res) => {
    const isDeleted = postService.deletePost(req.params.id);
    
    if (!isDeleted) {
        return res.status(404).json({ message: 'Post not found' });
    }
    
    res.status(200).json({ message: 'Post deleted successfully' });
};
