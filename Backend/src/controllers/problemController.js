const Problem = require("../models/problems");
const Submission = require("../models/submission");
const User = require("../models/user");
const {
  getLanguageById,
  submitBatch,
  submitToken,
} = require("../utils/problemUtility");


//create problem
const createProblem = async (req, res) => {
  const {
    title,
    description,
    difficulty,
    tag,
    visibleTestCases,
    hiddenTestCases,
    startCode,
    referenceSolution,
    problemCreator,
  } = req.body;

  try {

     const statusDescriptions = [
        null, // index 0 is empty since IDs start from 1
        "In Queue", // id: 1
        "Processing", // id: 2
        "Accepted", // id: 3
        "Wrong Answer", // id: 4
        "Time Limit Exceeded", // id: 5
        "Compilation Error", // id: 6
        "Runtime Error (SIGSEGV)", // id: 7
        "Runtime Error (SIGXFSZ)", // id: 8
        "Runtime Error (SIGFPE)", // id: 9
        "Runtime Error (SIGABRT)", // id: 10
        "Runtime Error (NZEC)", // id: 11
        "Runtime Error (Other)", // id: 12
        "Internal Error", // id: 13
        "Exec Format Error", // id: 14
      ];

    for (const { language, completeCode } of referenceSolution) {
      const languageId = getLanguageById(language);

      const submission = visibleTestCases.map((testcase) => ({
        source_code: completeCode,
        language_id: languageId,
        stdin: testcase.input,
        expected_output: testcase.output,
      }));

      const submitResult = await submitBatch(submission);
      const resultToken = submitResult.map((value) => value.token);
      const testResult = await submitToken(resultToken);

      for (const test of testResult) {
        if (test.status_id != 3) {
          return res.status(400).send(`Test case failed: ${statusDescriptions[test.status_id]}`);
        }
      }
    }

    
    const userProblem = await Problem.create({
      ...req.body,
      problemCreator: req.user._id,
    });

    res.status(201).send("problem Created Succesfully");
  } catch (err) {
    res.status(400).json({ Error: err.message });
  }
};

//update problem
const updateProblem = async(req,res) =>{
  const {id} = req.params;

    const {
    title,
    description,
    difficulty,
    tag,
    visibleTestCases,
    hiddenTestCases,
    startCode,
    referenceSolution,
    problemCreator,
  } = req.body;

  try {

    if(!id){
      res.status(400).send("Invalid ID");
    }

    const DsaProblem = await Problem.findById(id);
    if(!DsaProblem){
      return res.status(404).send("ID is not present in Server");
    }

    for (const { language, completeCode } of referenceSolution) {
      const languageId = getLanguageById(language);

      const submission = visibleTestCases.map((testcase) => ({
        source_code: completeCode,
        language_id: languageId,
        stdin: testcase.input,
        expected_output: testcase.output,
      }));

      const submitResult = await submitBatch(submission);
      const resultToken = submitResult.map((value) => value.token);
      const testResult = await submitToken(resultToken);

      for (const test of testResult) {
        if (test.status_id != 3) {
          return res.status(400).send(`Test case failed: ${statusDescriptions[test.status_id]}`);
        }
      }
    }

    const newProblem = await Problem.findByIdAndUpdate(id,{...req.body},{runValidators:true, new:true})
    res.status(200).send(newProblem);

  } 
  catch (err) {
    res.status(400).json({ Error: err.message });
  }

};


//delete problem
const deleteProblem = async(req,res)=>{
  const {id} = req.params;
  try{
     if(!id){
      res.status(400).send("Invalid ID");
    }

    const deletedProblem = await Problem.findByIdAndDelete(id);

    if(!deletedProblem){
      res.status(404).send("Problem is Missing");
    }
    res.status(200).send("Successfully Deleted");

  }
  catch(err){
    res.status(400).json({ Error: err.message });
  }
}

//get all problems
const getAllProblems = async(req,res)=>{
  
  try{
    const problem = await Problem.find({}).select('_id title difficulty tag');
    
    if(problem.length==0){
      return res.status(404).send("Problem is not present");
    }

    res.status(200).send(problem);  

  }
  catch(err){
    res.status(400).json({ Error: err.message });
  }
}

//get problems by id
const getProblembyId = async(req,res)=>{
  const {id} = req.params;
  try{
      if(!id){
      res.status(400).send("Invalid ID");
    }
    const problem = await Problem.findById(id).select('_id title description difficulty tag visibleTestCases startCode referenceSolution');
    
    if(!problem){
      return res.status(404).send("Problem is not present");
    }

    res.status(200).send(problem);
  }
  catch(err){
    res.status(400).json({Error : err.message})
  }
}

const solvedProblem = async(req,res)=>{
  try{
    const userId = req.user._id;
    const user = await User.findById(userId).populate({
      path:"problemSolved",
      select : "_id title difficulty tag"
    });
    res.status(200).send(user.problemSolved);
  }
  catch(err){
     res.status(400).json({Error : err.message})
  }
}

const getAllSubmission = async(req,res)=>{
  try {
    const userId = req.user._id;
    const problemId = req.params.id;
    const result = await Submission.find({userId,problemID});

    if(result.length===0){
      res.status(200).send("Empty Submission");
    }

    res.status(200).send(result);
  } catch (err) {
    res.status(500).send("invalid Request for submission")
  }
}

module.exports = {createProblem,updateProblem,deleteProblem,getProblembyId,getAllProblems,getAllSubmission,solvedProblem};