const mongoose = require('mongoose');

const expertSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    experience: {
        type: Number,
        required: true,
    },
    Rating: {
        type: Number,
        required: true,
    },
});

const ExpertModel = mongoose.model('Expert', expertSchema);
module.exports = ExpertModel;
