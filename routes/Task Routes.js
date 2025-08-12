const express = require("express");
const { CreateTask, AllTask, GetTask, GetSingleTask, DeleteSingleTask, UpdateSingleTask } = require("../controllers/Task");

const router = express.Router();

// router.get("/",GetTask);
router.get("/:id",GetSingleTask);
router.post("/", CreateTask);
router.get("/", GetTask);
router.delete("/",AllTask);
router.delete("/:id",DeleteSingleTask);
router.put("/:id",UpdateSingleTask);
module.exports = router;
