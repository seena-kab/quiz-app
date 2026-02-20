import { Question } from "../models/questions.interface";

export const questions: Question[] = [
    {
        id: 1,
        question: "Who is known as the father of psychoanalysis?",
        options: ["Sigmund Freud", "Carl Jung", "Wilhelm Wundt", "Alfred Adler"],
        correctAnswer: 0
    },

    {
        id: 2,
        question:" What is the term for a personality type characterized by competitiveness and urgency, often linked to stress-related illnesses?",
        options: ["Type B", "Type A", "Type C", "Type D"],
        correctAnswer: 1
    },

    {
        id: 3,
        question: "What concept did Carl Jung introduce to describe the shared, universal symbols and memories of the human race?",
        options: ["Collective Unconscious", "Ego", "Shadow", "Persona"],
        correctAnswer: 0
    },
    
    {
        id: 4,
        question: "What is the term for a personality type characterized by calmness, relaxation, and a slower pace of life?",
        options: ["Type A", "Type C", "Type B", "Type D"],
        correctAnswer: 2
    }
]