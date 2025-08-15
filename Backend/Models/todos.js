const mongoose = require('mongoose');
const toDoSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
        trim:true,
        minlength: 3,
        maxlength:50
    },
    description:{
        type: String,
        required: true,
        maxlength:500,
        trim:true
    },
    completed:{
        type: Boolean,
        default: false
    },
},{timestamps: true})
module.exports = mongoose.model('todos', toDoSchema);