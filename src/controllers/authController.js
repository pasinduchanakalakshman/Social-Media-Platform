import jwt from 'jsonwebtoken';
import * as userService from '../services/userService.js';

// Hardcoding the secret for this lab without dotenv.

export const JWT_SECRET = 'jwt_secret_lab_key_123!';

export const login = (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
    }

    const user = userService.authenticateUser(username, password);

    if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Create a JSON Web Token that contains the user ID and username
    const token = jwt.sign(
        { id: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: '1h' }
    );

    res.status(200).json({
        message: 'Login successful',
        token
    });
};
