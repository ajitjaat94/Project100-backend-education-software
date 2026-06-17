import { practiceSession } from "../../models/practiceSession.models.js";
import { asyncHelper } from "../../utils/utils.asyncHandler.js";
import { sendResponce } from "../../utils/utils.responce.js";

//----------------------------------------------------------------------------------------
async function resultApi(req, res) {

    //Step:1 - Get sessionId and find session
    const { sessionId } = req.params;

    if (!sessionId) {
        return sendResponce(
            res,
            400,
            false,
            "sessionId is required"
        );
    }

    const result = await practiceSession.findById(sessionId);

    if (!result) {
        return sendResponce(
            res,
            404,
            false,
            "session not found"
        );
    }

    //Step:2 - Complete test session
    if (result.status !== "completed") {
        result.status = "completed";
        await result.save();
    }

    //Step:3 - Calculate result
    const totalQuestion = result.questions.length;

    const attemptedQuestions = result.answers.length;

    const correct = result.answers.filter(
        answer => answer.isCorrect
    ).length;

    const wrong = attemptedQuestions - correct;

    const unattemptQuestions =
        totalQuestion - attemptedQuestions;

    const percentage =
        totalQuestion > 0
            ? (correct / totalQuestion) * 100
            : 0;

    //Step:4 - Send response
    return sendResponce(
        res,
        200,
        true,
        "Test completed successfully",
        {
            totalQuestion,
            attemptedQuestions,
            correct,
            wrong,
            unattemptQuestions,
            percentage: percentage.toFixed(2)
        }
    );
}

export const result = asyncHelper(resultApi);