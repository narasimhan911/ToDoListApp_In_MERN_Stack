const mongoose = require('mongoose')
const todoschema = new mongoose.Schema({
    username:{type:String},
    email:{type:String},
    password:{type:String}
})
module.exports = new mongoose.model('todoapp',todoschema)