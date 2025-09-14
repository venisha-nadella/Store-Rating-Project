const bcrypt = require('bcryptjs');

const passwordToHash = 'Admin@123'; // Replace with a strong password
bcrypt.hash(passwordToHash, 10, (err, hash) => {
    if (err) throw err;
    console.log(hash);
});