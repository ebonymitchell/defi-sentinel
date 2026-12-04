// Import Mongoose
const mongoose = require('mongoose');

// Define the project schema
const projectSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Project owner is required'],
        index: true
    },
    name: {
        type: String,
        required: [true, 'Project name is required'],
        trim: true
    },
    description: {
        type: String,
        trim: true,
        default: ''
    },
    tokenSymbol: {
        type: String,
        trim: true,
        uppercase: true,
        default: ''
    },
    tokenAddress: {
        type: String,
        trim: true,
        default: ''
    },
    network: {
        type: String,
        trim: true,
        default: ''
    }
}, {
    timestamps: true
});

// Create and export the Project model
module.exports = mongoose.model('Project', projectSchema);