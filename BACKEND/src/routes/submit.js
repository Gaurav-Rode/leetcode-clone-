const express = require("express");
const userMiddleware = require("../middleware/usermiddleware");
const submissionRouter = express.Router();
const {submitcode,runcode} = require("../controllers/submit_controller")

submissionRouter.post("/submit/:id",userMiddleware,submitcode);
submissionRouter.post("/runcode/:id",userMiddleware,runcode);


module.exports = submissionRouter;