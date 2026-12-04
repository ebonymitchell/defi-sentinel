// Import Mongoose
const mongoose = require('mongoose');

// Define the task schema
const taskSchema = new mongoose.Schema({
    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: [true, 'Project reference is required'],
        index: true
    },
    title: {
        type: String,
        required: [true, 'Task title is required'],
        trim: true
    },
    description: {
        type: String,
        trim: true,
        default: ''
    },
    status: {
        type: String,
        enum: {
            values: ['To Do', 'In Progress', 'Done'],
            message: 'Invalid task status'
        },
        default: 'To Do',
        required: true
    }
}, {
    timestamps: true
});

// Create and export the Task model
module.exports = mongoose.model('Task', taskSchema);