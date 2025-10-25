import mongoose from "mongoose";

const questionSchema = new Schema({
  quiz: { type: Schema.Types.ObjectId, ref: "Quiz" },
  questionText: String,
  options: [String],
  answer: String
});

export default mongoose.model("Questions", questionSchema);
