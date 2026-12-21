const mongoose = require("mongoose");

/**
 * ==> Given by user
 *
 * - Job Description: String
 * - resume texts: String
 * - self description: String
 *
 * ==> Given by AI
 *
 * ==> Overall Matching Score
 *
 * - Technical Questions: [{
 * question:"",
 * intention:"",
 * answer:"",
 *           }] ==> Different type of Questions
 * - Behavioral Questions: [{question:"",
 * intention:"",
 * answer:"",}] ==> Different type of Questions
 * - Skills Gap: [{
 * skill:"",
 * severity:{
 * type:string,
 * enum:["low","high","medium"]}}]
 * - Preparation Plan: [{
 *   day:Number
 *   focus:String
 *   tasks:[strings]
 * }] ==> Day wise
 */

const technicalQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, "Technical Questions are required"],
    },
    intention: {
      type: String,
      required: [true, "Intentions are required"],
    },
    answer: {
      type: String,
      required: [true, "Answer are required"],
    },
  },
  { _id: false },
);
const behaviouralQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, "Technical Questions are required"],
    },
    intention: {
      type: String,
      required: [true, "Intentions are required"],
    },
    answer: {
      type: String,
      required: [true, "Answer are required"],
    },
  },
  { _id: false },
);
const skillGapSchema = new mongoose.Schema(
  {
    skill: {
      type: String,
      required: [true, "Skills are required"],
    },
    severity: {
      type: String,
      enum: ["low", "medium", "high"],
      required: [true, "Severity is required"],
    },
  },
  { _id: false },
);

const preprationPlanScema = mongoose.Schema({
  day: {
    type: Number,
    required: [true, "Day is required"],
  },
  focus: { type: String, required: [true, "Focus is required"] },
  tasks: [
    {
      type: String,
      required: [true, "Tasks are required"],
    },
  ],
});

const interviewReportScema = new mongoose.Schema(
  {
    jobDescription: {
      type: String,
      required: [true, "job description required"],
    },
    resume: { type: String },
    selfDescription: { type: String },
    matchScore: { type: Number, min: 0, max: 100 },
    technicalQuestions: [technicalQuestionSchema],
    behaviouralQuestions: [behaviouralQuestionSchema],
    skillGaps: [skillGapSchema],
    preprationPlans: [preprationPlanScema],
  },
  {
    timestamps: true,
  },
);

const interviewReportModel = mongoose.model(
  "interviewReport",
  interviewReportScema,
);

module.exports = interviewReportModel;
