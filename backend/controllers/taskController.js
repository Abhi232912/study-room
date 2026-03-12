const db = require("../config/db");

/* GET TASKS OF A USER */
exports.getTasks = (req, res) => {

  const userId = req.params.userId;

  const sql = "SELECT * FROM tasks WHERE user_id=?";

  db.query(sql, [userId], (err, result) => {

    if (err) {
      console.log(err);
      return res.json({
        success: false,
        message: "Database error"
      });
    }

    res.json({
      success: true,
      tasks: result
    });

  });

};


/* ADD NEW TASK */
exports.addTask = (req, res) => {

  const { userId, title, startTime, endTime } = req.body;

  const sql = `
    INSERT INTO tasks (user_id,title,start_time,end_time)
    VALUES (?,?,?,?)
  `;

  db.query(sql, [userId, title, startTime, endTime], (err, result) => {

    if (err) {
      console.log(err);
      return res.json({
        success: false,
        message: "Error adding task"
      });
    }

    res.json({
      success: true,
      message: "Task added"
    });

  });

};

/* DELETE TASK */
exports.deleteTask = (req, res) => {

  const taskId = req.params.id;

  const sql = "DELETE FROM tasks WHERE id=?";

  db.query(sql, [taskId], (err, result) => {

    if (err) {
      console.log(err);
      return res.json({
        success: false,
        message: "Error deleting task"
      });
    }

    res.json({
      success: true,
      message: "Task deleted"
    });

  });

};

/* TOGGLE TASK COMPLETED */
exports.updateTaskStatus = (req, res) => {

  const taskId = req.params.id;
  const { completed } = req.body;

  const sql = "UPDATE tasks SET completed=? WHERE id=?";

  db.query(sql, [completed, taskId], (err, result) => {

    if (err) {
      console.log(err);
      return res.json({
        success:false,
        message:"Error updating task"
      });
    }

    res.json({
      success:true,
      message:"Task updated"
    });

  });

};