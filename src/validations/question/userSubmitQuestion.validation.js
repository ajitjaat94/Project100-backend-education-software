import { body } from "express-validator";

export const userSubmitQuestionValidation = [
    body('sessionId')
        .notEmpty()
        .withMessage('Session not found, Please start a new test.'),

    body('answers')
        .isArray({ min: 1 })
        .withMessage('anwer are requird'),


]