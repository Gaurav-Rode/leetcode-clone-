const express = require("express");
const problem_router = express.Router();

const {createProblem,updateProblem,deleteProblem,getProblemById, getAllProblems,getAllProblemSolvedByUser}= require("../controllers/problem_controller");
const adminMiddleware = require("../middleware/adminmiddleware");
const userMiddleware = require("../middleware/usermiddleware");

//we need to check and conform it is only admin who can manipulate problem schema;
problem_router.post("/create",adminMiddleware,createProblem);
problem_router.put("/update/:id",adminMiddleware,updateProblem);
problem_router.delete("/delete/:id",adminMiddleware,deleteProblem);

problem_router.get("/problembyid/:id",userMiddleware,getProblemById);
problem_router.get("/getallproblems",userMiddleware,getAllProblems);
problem_router.get("/getallproblemsolvedbyuser",userMiddleware,getAllProblemSolvedByUser);

module.exports= problem_router;
 