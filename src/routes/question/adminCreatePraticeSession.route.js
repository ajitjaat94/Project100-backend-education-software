import { creatPracticeSessionController } from "../../controller/question/adminPraticeSession.controller.js";
import express from "express"
import { verifyMeddleware } from "../../middlewares/verify-User.middlewares.js";
import { authorizeRoles } from "../../middlewares/role.middleware.js";
import { asyncHelper } from "../../utils/utils.asyncHandler.js";

const practiceSession = express.Router();
practiceSession.post(
    "/create",
    verifyMeddleware,
    authorizeRoles("admin"),
    asyncHelper(creatPracticeSessionController)
);

export const preacticeSessionRouter = practiceSession