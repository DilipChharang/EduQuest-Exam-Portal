const mongoose = require('mongoose');
const slugify = require('slugify');
const Schema = mongoose.Schema;

const ScreenSchema = new Schema({
    screenName: {
        type: String,
        required: true
    },
    // --- ADDED FIELDS START ---
    course: {
        type: String,
        required: true
    },
    semester: {
        type: Number,
        required: true,
        min: 1,
        max: 8
    },
    year: {
        type: Number,
        required: true
    },
    examType: {
        type: String,
        required: true,
        enum: ['1st In-Term', '2nd In-Term', '3rd In-Term', 'End-Term'] 
    },
    // --- ADDED FIELDS END ---
    slug: {
        type: String,
        unique: true
    },
    papers: [
        {
            type: Schema.Types.ObjectId,
            ref: 'Paper'
        }
    ],
     owner:{
      type: Schema.Types.ObjectId,
      ref: "User",
   },
});

module.exports = mongoose.model('Screen', ScreenSchema);

// Middleware to automatically create a slug from the screenName before saving
// ScreenSchema.pre('save', function (next) {
//     if (this.isModified('screenName')) {
//         this.slug = slugify(this.screenName, { lower: true, strict: true });
//     }
//     next();
// });