const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true,
        minglength: [3, 'Username must be at least 3 characters long.']
    },

    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true,
        minglength: [13, 'Email must be at least 3 characters long.']
    },

    password: {
        type: String,
        required: true,
        trim: true,
        minglength: [5, 'Password must be at least 3 characters long.']
    }
})

const userModel = mongoose.model('user', userSchema);

module.exports = userModel;