const mongoose = require('mongoose');

const ChatSchema = new mongoose.Schema({
    user: { type: String, default: "guest" },
    message: String,
    response: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Chat', ChatSchema);