const crypto = require('crypto');

// Generate a random string of 64 characters
const secretKey = crypto.randomBytes(64).toString('hex');

console.log('Your new secret key is:', secretKey);