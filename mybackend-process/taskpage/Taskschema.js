const mongoose = require('mongoose') 
const todotaschem = new mongoose.Schema({ 
    Task:{type:String} 
})
module.exports = new mongoose.model('todocontainer',todotaschem)