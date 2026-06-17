import { practiceSession } from "../../models/practiceSession.models.js";
import { questions } from "../../models/question.models.js";
import { asyncHelper } from "../../utils/utils.asyncHandler.js";
import { sendResponce } from "../../utils/utils.responce.js";

//-------------------------------------------------------------------------------------
async function submitQuestionApi(req, res) {

    //Step:1 - get sessionId and answers
    const { sessionId, answers } = req.body;

    const session = await practiceSession.findById(sessionId);

    if (!session) {
        return sendResponce(
            res,
            404,
            false,
            "session not found"
        )
    };

    //Step:2 - check correct answers
    let correct = 0;

    session.answers = [];

    for (const answer of answers) {

        if (!session.questions.includes(answer.questionId)) {
            continue;
        }

        const question = await questions.findById(answer.questionId);

        if (!question) {
            continue;
        }

        const isCorrect =
            question.correctOption === answer.selectOption;

        if (isCorrect) {
            correct++;
        }

        session.answers.push({
            questionId: answer.questionId,
            selectOption: answer.selectOption,
            isCorrect,
        });

    }

    //Step:3 - save session
    await session.save();

    sendResponce(
        res,
        200,
        true,
        "Answers submitted successfully",

    )
}

export const submitQuestion = asyncHelper(submitQuestionApi);