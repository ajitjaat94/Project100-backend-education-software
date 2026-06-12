import { practiceSession } from "../../models/practiceSession.models.js";
import { questions } from "../../models/question.models.js";
import { sendResponce } from "../../utils/utils.responce.js";
import { asyncHelper } from "../../utils/utils.asyncHandler.js";

async function createPracticeSession(req, res) {
    const { title, marks, questionIds } = req.body;
    if (!title || !marks || questionIds?.length) {
        return sendResponce(res, 400, false, "Title,marks and QuestionIds are required");
    }
    //Check questions exist
    const questionDoc = await questions.find({
        _id: { $in: questions }
    });
    if (questionDoc.length !== questionIds.length) {
        return sendResponce(res, 400, false, "Some question do not exist");
    };
    //Create session
    const session = await practiceSession.create({
        userId: req.user._id,
        title,
        marks,
        questions: questionIds

    });

    //responce
    return sendResponce(
        res,
        201,
        true,
        "Practice session created successfully",
        { session }
    );
}

export const creatPracticeSessionController = asyncHelper(createPracticeSession);