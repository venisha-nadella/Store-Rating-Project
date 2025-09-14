// routes/authRoutes.js
const express = require('express');
const { check } = require('express-validator');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticateToken } = require('../middleware/authMiddleWare');

router.post(
	'/signup',
	[
		check('name', 'Name is required').not().isEmpty(),
		check('name', 'Name must be between 20 and 60 characters').isLength({ min: 5, max: 30 }),
		check('email', 'Please include a valid email').isEmail(),
		check('password', 'Password must be 8-16 characters and include at least one uppercase letter and one special character')
			.matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/),
		check('address', 'Address must not exceed 400 characters').isLength({ max: 400 }),
	],
	authController.signup
);

router.post(
  '/login',
  [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists(),
  ],
  authController.login
);

router.post(
  '/update-password',
  authenticateToken,
  [
    check('password', 'Password must be 8-16 characters and include at least one uppercase letter and one special character')
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/)
  ],
  authController.updatePassword
);

module.exports = router;
