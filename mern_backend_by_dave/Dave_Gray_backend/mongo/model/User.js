const { string } = require('i/lib/util');
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
    username:{
        type:String,
        required:true
    },
    roles:{
        User:{
            typ:Number,
            default:2001
        },
        Editor:Number,
        Admin:Number
    },
    password:{
        type:String,
        required:true
    },
    refreshToken:string
})

module.exports = mongoose.model('User',userSchema)