const express = require('express');
const verifyUser = require('../middleware/userMiddleware');
const {submitCode,runCode} = require('../controllers/submissionController');
const submissionRateLimiter = require('../middleware/submitRateLimiter');
const submitRouter = express.Router();


submitRouter.post("/submit/:id",verifyUser,submissionRateLimiter,submitCode);
submitRouter.post("/run/:id",verifyUser,submissionRateLimiter,runCode);


module.exports = submitRouter;