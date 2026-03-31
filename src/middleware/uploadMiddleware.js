import multer from 'multer';
import path from 'path';

// Define where to store the uploaded images and how to name them
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Store images in the uploads folder
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + path.extname(file.originalname)); // Generate a unique name to avoid overwriting
    }
});

export const upload = multer({ storage });
