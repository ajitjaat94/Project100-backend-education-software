import express from "express";
import { signup, login } from "../../controller/auth/auth.controller.js"
import { asyncHelper } from "../../utils/utils.asyncHandler.js";
import { signupValidate } from "../../validations/auth/signup.validation.js";
import { loginValidation } from "../../validations/auth/login.validation.js";
import {validatorMiddleware} from "../../middlewares/validation.middleware.js"


const authRout = express.Router();
authRout.post("/signup",
    signupValidate,
    validatorMiddleware,
    asyncHelper(signup)
);

authRout.post("/login",
    loginValidation,
    validatorMiddleware,
    asyncHelper(login)
);

export const authRoutes = authRout;