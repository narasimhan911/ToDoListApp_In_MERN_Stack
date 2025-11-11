const mongoos = require('mongoose')
mongoos.connect('mongodb://127.0.0.1/todolist')
var db = mongoos.connection
db.on('error',console.error.bind('error'))
db.once('open',()=>{
    console.log("Database is connnected");
}) 

module.exports = db