import express from "express";
import { getPracticeCardApi } from "../../controller/question/practiceCard.controller.js";


const practiceCard = express.Router();

practiceCard.get("/card",
    getPracticeCardApi
);

export const practiceCardRoute = practiceCard;