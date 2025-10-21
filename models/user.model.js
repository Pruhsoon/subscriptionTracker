import mongoose from 'mongoose'

const UserSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        minlength: 2,
        maxlength: 50,
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^[^\s@]+@[a-zA-Z0-9._-]+\.[a-zA-Z]+$/, 'Please enter a valid email'],
    },
    password:{
        type: String,
        required: [true, 'Password is required'],
        minlength: 6,
    },

}, {
    timestamps: true
});

const User = mongoose.model('User', UserSchema);

export default User;