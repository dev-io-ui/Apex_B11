const mongoose = require('mongoose');
const User = require('../Models/userModel');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');

dotenv.config();

async function registerUser(req, res) {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = new User({ name, email, password: hashedPassword });

    user.save()
        .then(() => {
            res.status(201).json({ message: 'User registered successfully' }, { user });
        })
        .catch((err) => {
            res.status(500).json({ message: 'Error registering user', error: err });
        });
}

module.exports = { registerUser };