const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const problemSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    difficulty: {
        type: String,
        enum: ["Easy", "Medium", "Hard"]
    },
    tags: {
        type: String,
        enum: ["array", "number_theory", "linked_list", "graph", "tree", "string", "recursion", "stack", "queue", "greedy", "dynamic_programming"]
    },
    visible_testcases: [
        {
            input: {
                type: String,
                required: true
            },
            output: {
                type: String,
                required: true
            },
            explanation: {
                type: String,
                required: true
            }
        }
    ],
    hidden_testcases: [
        {
            input: {
                type: String,
                required: true
            },
            output: {
                type: String,
                required: true
            },
            explanation: {
                type: String,
                required: true
            }
        }
    ],
    starter_code: {
        cpp: { type: String, required: true },
        java: { type: String, required: true },
        javascript: { type: String, required: true }

    },

    problem_creator: {
        type: Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    reference_solution: [
        {
            language: {
                type: String,
                required: true
            },
            source_code: {
                type: String,
                required: true
            }
        }
    ]

})

const problems = mongoose.model("problem", problemSchema);
module.exports = problems;
