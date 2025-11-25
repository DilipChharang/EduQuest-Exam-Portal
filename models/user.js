const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const passportLocalMongoose = require('passport-local-mongoose');

const UserSchema = new Schema({
    email: {
        type: String,
        required: true
    },
    
});

// Ye plugin username aur password (hashing ke saath) apne aap add kar dega
UserSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model('User', UserSchema);