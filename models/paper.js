const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PaperSchema = new Schema({
    url: String,
    filename: String,
    // --- YE NEW FIELD ADD KAREIN ---
    owner: {
        type: Schema.Types.ObjectId,
        ref: 'User' // User model se link karega
    },
    isUsed: {
        type: Boolean,
        default: false // Default 'false' hona chahiye taaki Library mein dikhe
    }

});

module.exports = mongoose.model('Paper', PaperSchema);