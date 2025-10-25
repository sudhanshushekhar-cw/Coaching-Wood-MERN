import mongoose, { Schema } from "mongoose";

const quizeSchema = new Schema({
    name: { type: String, required: true },
    noOfQuestions: { type: Number, required: true },
    marksOfEachQuestion: { type: Number, required: true },
    questions:[{type:mongoose.Schema.Types.ObjectId, ref:"Questions"}],
    creator: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" },
    createdAt: { type: Date, default: Date.now },
});

export const Quiz = mongoose.model("Quiz", quizeSchema);
