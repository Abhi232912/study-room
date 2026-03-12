const express = require("express");
const router = express.Router();

const {
  getTasks,
  addTask,
  deleteTask,
  updateTaskStatus
} = require("../controllers/taskController");

/* GET TASKS OF USER */
router.get("/tasks/:userId", getTasks);

/* ADD NEW TASK */
router.post("/tasks", addTask);
router.delete("/tasks/:id", deleteTask);
router.put("/tasks/:id", updateTaskStatus);
module.exports = router;