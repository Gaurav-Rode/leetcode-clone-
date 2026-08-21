
const problems = require("../models/problem");
const users = require("../models/user");
const {language_id,submit_batch,submit_token} = require("../utilities/language_id");

const createProblem = async (req, res) => {

    const { title, description, difficulty, tags, visible_testcases, hidden_testcases, starter_code, reference_solution } = req.body ;
    try{
        //we got the problem schema 

        //validate the question using referance solution and visible test cases and judge0;
        
        for(const element of reference_solution){
            const {language, source_code} = element;

            const submissions = visible_testcases.map(({input,output})=>({
     
                "language_id": language_id(language),
                "source_code": source_code,
                "stdin": input,
                "expected_output": output
        
            }))

            const submit_result = await submit_batch(submissions);

            //get the test actual result after passing tokens\
            const result_token = submit_result.map((value)=>value.token);
            const test_result = await submit_token(result_token);

            //check if any test case got error or something else
            for(const test of test_result){
                if(test.status?.id!=3){
                    res.send("Error Occured: "+test.status.description)
                }
            }    
            //submit_result would contain a array of objects where each object contain token
            
        }

        //create problem in db
        const userProblem = await problems.create({
            ...req.body,
            problem_creator:req.result.id
        })
        res.send("Problem Created Succesfully.")

    }
    catch(err){
        res.send("Error:"+ err.message);
    }
}

const updateProblem =async (req,res)=>{
    
    const {id}= req.params;
    
    const { title, description, difficulty, tags, visible_testcases, hidden_testcases, starter_code, reference_solution } = req.body ;
    try{
        if(!id){
            return res.status(400).send("Id of problem is not present.");
        }
        //check as earlier all fields are working correctly.
        for(const element of reference_solution){
            const {language, source_code} = element;

            const submissions = visible_testcases.map(({input,output})=>({
     
                "language_id": language_id(language),
                "source_code": source_code,
                "stdin": input,
                "expected_output": output
        
            }))

            const submit_result = await submit_batch(submissions);

            //get the test actual result after passing tokens\
            const result_token = submit_result.map((value)=>value.token);
            const test_result = await submit_token(result_token);

            //check if any test case got error or something else
            for(const test of test_result){
                if(test.status?.id!=3){
                    return res.status(400).send("Error Occured: "+test.status.description)
                }
            }    
            //submit_result would contain a array of objects where each object contain token
            
        }

        //check if problem present in database
        const is_present_problem = await problems.findById(id);

        if(!is_present_problem){
           return res.status(400).send("Problem not found in database.");
        }
        //update problem

        const problem =await problems.findByIdAndUpdate(id,
            {...req.body},
            {
                runValidators: true,
                new : true
            }
        )
        res.status(200).send("Problem updated successfully.")
    }
    catch(err){
        res.status(400).send("Error : "+err.message);
    }
}


const deleteProblem =async (req,res)=>{
    
    const {id} = req.params;

    try{
        if(!id){
            return res.status(400).send("Id not present.")
        }
        const problem = await problems.findByIdAndDelete(id);
        if(!problem){
            return res.send(400).send("Problem not found in database.")
        }
        res.status(200).send("Problem deleted successfully.")

    }
    catch(err){
        res.status(400).send("Error : "+err.message);
    }
}

const getProblemById = async (req,res)=>{

    const {id}=req.params;

    try{
        if(!id){
            return res.status(400).send("Id not present.")
        }
        const problem = await problems.findById(id).select('_id title description difficulty tags');
        if(!problem){
            return res.status(404).send("Problem not found.")
        }

        res.status(200).send(problem);

    }

    catch(err){
        res.status(400).send("Error : "+err.message);
    }
}

const getAllProblems = async (req,res)=>{

    try{
         
        // here we are fetching all problems and sending them as response which is not recommended insteed we shall use pagination.
        // const all_problems = await problems.find({});

        // if(all_problems.length==0){
        //     return res.status(404).send("There are no problems present in the database.");
        // }
        // res.status(200).send(all_problems);


        //pegination
        const page = parseInt(req.query.page)||1; 
        const limit = parseInt(req.query.limit)||10; 

        const all_problems = await problems.find({}).select("_id title difficulty tags").skip((page-1)*limit).limit(limit);
         if(all_problems.length==0){
            return res.status(200).send("There are no problems present in the database.");
        }
        res.status(200).send(all_problems);

        // we can apply filter on data using find({......here write quries......});
        
 
    }
    catch(err){
        res.status(400).send("Error: "+err.message);
    }
}

const getAllProblemSolvedByUser = async (req,res)=>{
    try{
        // const count = req.result.problem_solved;
        
        const userId = req.result._id;
        // const user = await users.findById(userId).populate("problem_solved")
        const user = await users.findById(userId).populate({
            path:"problem_solved",
            select:"_id title difficulty tags"
        })
        if(!user){
            return res.status(400).send("No user present.")
        }
        res.status(200).send("Problem solved by user are: "+ user.problem_solved)
    }
    catch(err){
        console.log(err);
        return res.status(500).send("Server Error.");
    }
}
module.exports = { createProblem ,updateProblem,deleteProblem,getProblemById,getAllProblems,getAllProblemSolvedByUser};