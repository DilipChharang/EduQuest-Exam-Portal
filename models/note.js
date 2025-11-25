const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const NoteSchema = new Schema({
    title: {
        type: String,
        required: true 
    },
    // --- NEW: SUBJECT NAME ---
    subject: {
        type: String,
        required: true // e.g., "Data Structures"
    },
    // --- NEW: CATEGORY ---
    category: {
        type: String,
        enum: ['Handwritten Notes', 'Lecture Slides (PPT)', 'Book / PDF', 'Solved Papers', 'Other'],
        required: true
    },
    course: {
        type: String,
        required: true
    },
    semester: {
        type: Number,
        required: true
    },
    year: {
        type: Number,
        required: true
    },
    pdfUrl: {
        type: String,
        required: true
    },
    pdfPublicId: {
        type: String,
        required: true
    },
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    }
});

module.exports = mongoose.model('Note', NoteSchema);