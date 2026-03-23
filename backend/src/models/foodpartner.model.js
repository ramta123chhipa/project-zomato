const mongoose = require('mongoose');

const foodPartnerSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
     contactName:{
        type: String,
        reuired: true
    },
    phone:{
        type: String,
        required: true
    },
    address:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true,
    }
})

const foodPartnerModel = mongoose.model("foodPartner",foodPartnerSchema);

module.exports = foodPartnerModel;