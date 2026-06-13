import { practiceCard } from "../../models/practiceCard.models.js";
import { sendResponce } from "../../utils/utils.responce.js";
import { asyncHelper } from "../../utils/utils.asyncHandler.js";

async function praticeCardApi(req, res) {

    const { category, subject, difficulty } = req.query;

    const filter = {};

    if (category && category !== "All") {
        filter.category = category;
    }

    if (subject && subject !== "All") {
        filter.subject = subject;
    }

    if (difficulty && difficulty !== "All") {
        filter.difficulty = difficulty;
    }

    const cards = await practiceCard.find(filter);

    if (!cards.length) {
        return sendResponce(
            res,
            404,
            false,
            "practice card not found"
        );
    }

    return sendResponce(
        res,
        200,
        true,
        "practice card fetch successfully",

        {cards}

    );
}

export const getPracticeCardApi = asyncHelper(praticeCardApi);