const Problem = require("../models/problems");
const Submission = require("../models/submission");
const {
  getLanguageById,
  submitBatch,
  submitToken,
} = require("../utils/problemUtility");

// submit code
const submitCode = async (req, res) => {
  try {
    const { id } = req.params;
    const userId =  req.userID || req.user?._id;
    const problemID = id;
    const { code, language } = req.body;

    if (!userId || !problemID || !code || !language) {
      return res.status(400).send("Some field missing");
    }

    //fetch the problem from the database..
    const problem = await Problem.findById(problemID);

    if (!problem || !problem.hiddenTestCases) {
  return res.status(404).json({ error: 'Problem not found or test cases missing' });
}

    //we get the testcases from the problem.
    const IntialsubmitResult = await Submission.create({
      userId,
      problemID,
      code,
      language,
      status: "pending",
      totalTestCases: problem.hiddenTestCases.length,
    });

    //now code will submit by the judge0

    const languageID = getLanguageById(language);

    const submission = problem.hiddenTestCases.map((testcase) => ({
      source_code: code,
      language_id: languageID,
      stdin: testcase.input,
      expected_output: testcase.output,
    }));

    const submitResult = await submitBatch(submission);
    const resultToken = submitResult.map((value) => value.token);
    const testResult = await submitToken(resultToken);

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

    let TestCasesPassed = 0;
    let runtime = 0;
    let memory = 0;
    let status = "Accepted";
    let errorMessage = "";

    for (const test of testResult) {
      if (test.status_id === 3) {
        TestCasesPassed++;
        runtime += parseFloat(test.time || "0");
        memory = Math.max(memory, test.memory || 0);
      } else {
        status = statusDescriptions[test.status_id];
        errorMessage = test.stderr || test.compile_output || "";
      }
    }

    //now update submission
    IntialsubmitResult.status = status;
    IntialsubmitResult.totalTestCases = TestCasesPassed;
    IntialsubmitResult.errorMessage = errorMessage;
    IntialsubmitResult.runtime = runtime;
    IntialsubmitResult.memory = memory;

    await IntialsubmitResult.save();

    if(!req.user.problemSolved.includes(problemID)){
      req.user.problemSolved.push(problemID);
      await req.user.save();
    }

    res.status(201).send(IntialsubmitResult);
  } catch (err) {
    res.status(400).json({ Error: err.message });
  }
};

//Run code
const runCode = async(req,res)=>{
  try {
    const { id } = req.params;
    const userId =  req.userID || req.user?._id;
    const problemID = id;
    const { code, language } = req.body;

    if (!userId || !problemID || !code || !language) {
      return res.status(400).send("Some field missing");
    }

    //fetch the problem from the database..
    const problem = await Problem.findById(problemID);

    if (!problem || !problem.visibleTestCases) {
  return res.status(404).json({ error: 'Problem not found or test cases missing' });
}
    
    //now code will submit by the judge0
    const languageID = getLanguageById(language);

    const submission = problem.visibleTestCases.map((testcase) => ({
      source_code: code,
      language_id: languageID,
      stdin: testcase.input,
      expected_output: testcase.output,
    }));

    const submitResult = await submitBatch(submission);
    const resultToken = submitResult.map((value) => value.token);
    const testResult = await submitToken(resultToken);

  
    res.status(201).send(testResult);
  } catch (err) {
    res.status(400).json({ Error: err.message });
  }
}

module.exports = {submitCode,runCode};
