const express = require("express");
const { User, Login, LoginChris, UpdateUser, FetchUser, CreateUser, GetUser, GetSingleUser, deleteUser } = require("../controllers/UserController");


const router = express.Router();

// router.get("/",GetTask);
// router.get("/:id",GetSingleTask);

// router.get("/", GetTask);
// router.delete("/",AllTask);
// router.delete("/:id",DeleteSingleTask);
// router.put("/:id",UpdateSingleTask);


router.post("/", User)
router.post("/Login", LoginChris);
router.put("/update/:id", UpdateUser);
router.get("/users", GetUser);
router.get("/:id", GetSingleUser)
router.delete("/:id", deleteUser)



module.exports = router;