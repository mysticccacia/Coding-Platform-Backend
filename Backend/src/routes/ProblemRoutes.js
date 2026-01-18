const express = require('express');
const problemRouter = express.Router();
const isAdmin = require('../middleware/adminMiddleware');
const { createProblem, updateProblem, deleteProblem, getAllProblems, getProblembyId, solvedProblem, getAllSubmission } = require('../controllers/problemController');
const verifyUser = require('../middleware/userMiddleware');

//through admin
problemRouter.post('/create', isAdmin,createProblem);
problemRouter.put('/update/:id',isAdmin,updateProblem);
problemRouter.delete('/delete/:id',isAdmin,deleteProblem);


//anyone can use this api
problemRouter.get('/getAllProblems',verifyUser,getAllProblems);
problemRouter.get('/getProblemById/:id',verifyUser,getProblembyId);
problemRouter.get('/solvedProblems',verifyUser,solvedProblem);
problemRouter.get("/getAllSubmission/:id",verifyUser,getAllSubmission);

module.exports = problemRouter;