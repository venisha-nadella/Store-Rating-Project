// middleware/authMiddleware.js
const jwt = require('jsonwebtoken');

// A hardcoded secret for now. We will move this to a .env file later.
const jwtSecret = process.env.JWT_SECRET; 

// Middleware to verify the JWT from the request header
function authenticateToken(req, res, next) {
    // Get the token from the Authorization header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Format: Bearer TOKEN

    if (token == null) {
        return res.status(401).json({ msg: 'No token, authorization denied' });
    }

    // Verify the token
    jwt.verify(token, jwtSecret, (err, user) => {
        if (err) {
            console.error('Token verification error:', err);
            return res.status(403).json({ msg: 'Token is not valid' });
        }

        // Add the user payload from the token to the request object
        req.user = user;
        next(); // Proceed to the next middleware or route handler
    });
};
const authorizeRole = (requiredRole) => {
    return (req, res, next) => {
        // We assume the authenticateToken middleware has already run
        // and attached the user object to the request.
        if (req.user && req.user.user.role === requiredRole) {
            next(); // User has the required role, proceed.
        } else {
            return res.status(403).json({ msg: 'Access denied, you do not have the required permissions' });
        }
    };
};

module.exports = {
    authenticateToken,
    authorizeRole,
};