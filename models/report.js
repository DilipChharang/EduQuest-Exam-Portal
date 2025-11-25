const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ReportSchema = new Schema({
    // Kis user ne report kiya
    reportedBy: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    // Kis item ko report kiya (Note ID ya Screen ID)
    targetId: {
        type: Schema.Types.ObjectId,
        required: true
    },
    // Wo item kya tha? (Note ya PYQ)
    targetType: {
        type: String,
        enum: ['Note', 'Screen'], // Sirf ye do allow hain
        required: true
    },
    // Report ka karan
    reason: {
        type: String,
        enum: ['Spam', 'Wrong Subject/Course', 'Inappropriate Content', 'File Not Opening', 'Other'],
        required: true
    },
    // Extra details (Optional)
    description: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Report', ReportSchema);