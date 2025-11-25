const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PaperSchema = new Schema({
    url: String,
    filename: String
});

module.exports = mongoose.model('Paper', PaperSchema);