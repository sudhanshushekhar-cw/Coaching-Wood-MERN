import {Quiz} from "../models/quize.model.js"

export const createQuize = async (req,res)=>{
    const userId = req.id;
    const { name, noOfQuestions, marksOfEachQuestion} = req.body;
    try {
        const newQuiz = await Quiz.create({name,noOfQuestions,marksOfEachQuestion, creator:userId})
        res.status(201).json({ success: true, quiz: newQuiz });
    } catch (error) {
        res.status(200).json({ message: error });

    }
   
    console.log("request comming" + userId);
}