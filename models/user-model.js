const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
    name:{
        type : String,
        required : true
    },
    email:{
        type : String,
        required : true,
        unique : true
    },
    password:{
        type : String,
        required : true
    },
    subscriptionType:{
        type : String,
        required : true,
    },
    subscriptionDate:{
        type : Date,
        required : true,
    },
    issuedBook:[{
        type : mongoose.Schema.Types.ObjectId,
        required : true,
        ref : 'Book'
    }],

}, { timestamps: true })

module.exports = mongoose.model('User', userSchema);