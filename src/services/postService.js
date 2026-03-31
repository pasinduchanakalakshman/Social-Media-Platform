// In-memory data store for posts
let posts = [];
let currentId = 1;

export const getAllPosts = (page = 1, limit = 10) => {
    // Slice the array based on the requested page and limit
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    return posts.slice(startIndex, endIndex);
};

export const getPostById = (id) => {
    return posts.find((post) => post.id === parseInt(id, 10));
};

export const createPost = (postData) => {
    const newPost = { id: currentId++, ...postData };
    posts.push(newPost);
    return newPost;
};

export const updatePost = (id, postData) => {
    const index = posts.findIndex((post) => post.id === parseInt(id, 10));
    
    // Return null if post doesn't exist to let the controller handle the 404 response
    if (index === -1) return null;
    
    posts[index] = { ...posts[index], ...postData };
    return posts[index];
};

export const deletePost = (id) => {
    const index = posts.findIndex((post) => post.id === parseInt(id, 10));
    
    if (index === -1) return false;
    
    posts.splice(index, 1);
    return true;
};
