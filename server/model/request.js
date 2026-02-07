const mongoose = require('mongoose');
const { Schema, model } = mongoose;

const requestSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    }
});

const Request = model('Request', requestSchema);
module.exports = Request;
