const mongoose = require('mongoose');

const saveShema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    food: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "food",
        required: true
    }
},{
    timestamps: true
})

const saveModel = mongoose.model('save', saveShema);
module.exports = saveModel;