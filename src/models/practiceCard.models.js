import mongoose from "mongoose";
const practiceCardSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true
    },

    subject: {
        type: String,
        required: true
    },

    difficulty: {
        type: String,
        enum: ["Easy", "Medium", "Hard"],
        required: true
    },

    totalQuestions: {
        type: Number,
        required: true
    },

    marks: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
});

export const practiceCard = mongoose.model("practiceCard", practiceCardSchema)