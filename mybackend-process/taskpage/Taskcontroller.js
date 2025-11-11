const userscheme = require('./Taskschema');

// ✅ Add Task
const taskadd = (req, res) => {
    let todotask = new userscheme({
        Task: req.body.Task
    });

    todotask.save()
        .then((result) => {
            res.json({
                mesg: "Task is saved",
                data: result
            });
        })
        .catch((error) => {
            console.log(error);
        });
};

// ✅ View All Tasks
const taskview = (req, res) => {
    userscheme.find()
        .then((result) => {
            res.json({
                mesg: "Task is viewed",
                data: result
            });
        })
        .catch((error) => {
            console.log(error);
        });
};

// ✅ Update Task by ID
const taskupdate = (req, res) => {
    const taskId = req.params.id;
    const updatedTask = { Task: req.body.Task };

    userscheme.findByIdAndUpdate(taskId, updatedTask, { new: true })
        .then((result) => {
            if (!result) {
                return res.status(404).json({ mesg: "Task not found" });
            }
            res.json({
                mesg: "Task was updated successfully",
                data: result
            });
        })
        .catch((error) => {
            console.log(error);
            res.status(500).json({ mesg: "Error updating task" });
        });
};

// ✅ Delete Task by ID
const taskdelete = (req, res) => {
    userscheme.findByIdAndDelete(req.body.id)
        .then((result) => {
            if (!result) {
                return res.status(404).json({ mesg: "Task not found" });
            }
            res.json({
                mesg: "Task was deleted successfully",
                data: result
            });
        })
        .catch((error) => {
            res.status(500).json({
                mesg: "Error deleting task",
                error: error
            });
        });
};

module.exports = { taskadd, taskview, taskupdate, taskdelete };
