import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../controllers/authController.js';

export const verifyToken = (req, res, next) => {
    // The client should send the token in the headers as "Authorization: Bearer <token>"
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    const token = authHeader.split(' ')[1]; // Extract the token portion

    try {
        // Verify the token using secret key
        const decoded = jwt.verify(token, JWT_SECRET);

        // Attach the decoded payload to the request object so upcoming controllers know who is making the request
        req.user = decoded;

        // Move on to the function (the protected route)
        next();
    } catch (error) {
        return res.status(403).json({ message: 'Invalid or expired token.' });
    }
};
