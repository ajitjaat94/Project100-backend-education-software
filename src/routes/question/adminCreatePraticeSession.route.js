import { creatPracticeSessionController } from "../../controller/question/adminPraticeSession.controller";
import express from "express"
import { verifyMeddleware } from "../../middlewares/verify-User.middlewares";
import { authorizeRoles } from "../../middlewares/role.middleware";
import { asyncHelper } from "../../utils/utils.asyncHandler";

const practiceSession = express.Router();
practiceSession.post(
    "/create",
    verifyMeddleware,
    authorizeRoles("admin"),
    asyncHelper(creatPracticeSessionController)
);

export const preacticeSessionRouter = practiceSession