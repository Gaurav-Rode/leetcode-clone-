
const problems = require("../models/problem");
const submissions = require("../models/submission");
const { language_id, submit_batch, submit_token } = require("../utilities/language_id");

const submitcode = async (req, res) => {

    try {
        const userId = req.result._id;
        const problemId = req.params.id;
        const { code, language } = req.body;

        if (!userId || !problemId || !code || !language) {
            return res.status(400).send("Some fields are missing.")
        }

        const problem = await problems.findById(problemId);
        if (!problem) {
            return res.status(400).send("problem is missing.")
        }
      
        //first store the submission to database and can after update it 

        const subresult = await submissions.create({
            userId,
            problemId,
            code,
            language,
            testCasesPassed: 0,
            status: "pending",
            totalTestCases: problem.hidden_testcases.length

        })

        //now can send code to judge0 and get the ouptut;

        const submissionBatch = problem.hidden_testcases.map(({ input, output }) => ({

            "language_id": language_id(language),
            "source_code": code,
            "stdin": input,
            "expected_output": output

        }));
        //we have created batch lets submit it
        
        const submit_result = await submit_batch(submissionBatch);

        //get the test actual result after passing tokens\
        const result_token = submit_result.map((value) => value.token);
        const test_result = await submit_token(result_token);

        // we have got the result of all testcases in the format of arraay of objects
        let runtime = 0;
        let memory = 0;
        let Passedtestcases = 0;
        let errormessage = "";
        let status = "accepted";


        let hasError = false;
        let hasWrong = false;

        console.log(test_result)
        //loop on result and update the above variables;
        for (const test of test_result) {

            if (test.status.id == 3) {
                Passedtestcases++;
                runtime += parseFloat(test.time);
                memory = Math.max(memory, parseFloat(test.memory));
            }
            else {
                if (test.status.id == 4) {
                    hasError = true;
                    errormessage = test.stderr;
                }
                else {
                    hasWrong = true;
                }
            }
        }

        if (hasError) status = "error";
        else if (hasWrong) status = "wrong_answer";
        else status = "accepted";

        subresult.status = status;
        subresult.testCasesPassed = Passedtestcases;
        subresult.errormessage = errormessage;
        subresult.runtime = runtime;
        subresult.memory = memory;

        await subresult.save();
        res.status(200).send(subresult);

        // update problems solved by users add if problem if first time solved by user
        if(!req.result.problem_solved.includes(problemId)){
            req.result.problem_solved.push(problemId);
            await req.result.save();
        }

    }
    catch (err) {
        console.log(err)
        return res.status(500).send("Error"+err.message);
    }
}
const runcode = async (req,res)=>{
    try{

        const userId = req.result._id;
        const problemId = req.params.id;
        const { code, language } = req.body;

        if (!userId || !problemId || !code || !language) {
            return res.status(400).send("Some fields are missing.")
        }

        const problem = await problems.findById(problemId);
        if (!problem) {
            return res.status(400).send("problem is missing.")
        }

        const submissionBatch = problem.visible_testcases.map(({ input, output }) => ({

            "language_id": language_id(language),
            "source_code": code,
            "stdin": input,
            "expected_output": output

        }));
        //we have created batch lets submit it
        
        const submit_result = await submit_batch(submissionBatch);

        //get the test actual result after passing tokens\
        const result_token = submit_result.map((value) => value.token);
        const test_result = await submit_token(result_token);

        res.status(200).send(test_result);
    }
    catch(err){
        return res.status(500).send("Server error.")
    }
}

module.exports = { submitcode, runcode };