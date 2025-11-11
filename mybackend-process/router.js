const expres = require('express') 
const routes = expres.Router();
const regscontroller = require('./registeraccount/Todocontroll')//account controller 
const taskcontroller = require('./taskpage/Taskcontroller')//taskpage controller
routes.post('/todoadd',regscontroller.todoreg) 
routes.post('/todoemail',regscontroller.loginController) 
routes.post('/taskadd',taskcontroller.taskadd)
routes.post('/taskview',taskcontroller.taskview) 
routes.put('/taskupdate/:id', taskcontroller.taskupdate); 
routes.post('/taskdelete',taskcontroller.taskdelete) 
module.exports= routes