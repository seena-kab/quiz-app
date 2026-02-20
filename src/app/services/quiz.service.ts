import { Injectable } from "@angular/core";
import { Question } from "../models/questions.interface";
import { questions } from "../data/questions";

@Injectable({
    providedIn: 'root'
})

export class QuizService {
    private questions: Question[] = questions;
    currentQuestionIndex = -1; // Start at -1, will be set to 0 when quiz starts
    score = 0;
    userAnswers: (number | null)[] = []; // null means unanswered or timeout
    isQuizStarted = false;
    isQuizCompleted = false;

    getCurrentQuestion(): Question | null {
        if (this.currentQuestionIndex >= 0 && this.currentQuestionIndex < this.questions.length) {
            return this.questions[this.currentQuestionIndex];
        }
        return null;
    }

    getTotalQuestions(): number {
        return this.questions.length;
    }

    isLastQuestion(): boolean {
        return this.currentQuestionIndex === this.questions.length - 1;
    }

    nextQuestion(): void {
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
        } else {
            this.completeQuiz();
        }
    }

    previousQuestion(): void {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
        }
    }

    startQuiz(): void {
        this.isQuizStarted = true;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.isQuizCompleted = false;
        // Initialize userAnswers array with null values
        this.userAnswers = new Array(this.questions.length).fill(null);
    }

    submitAnswer(answer: number): boolean {
        const currentQuestion = this.getCurrentQuestion();
        if (!currentQuestion) {
            return false;
        }

        // Store the answer at the current question index
        this.userAnswers[this.currentQuestionIndex] = answer;

        // Check if answer is correct
        const isCorrect = answer === currentQuestion.correctAnswer;
        if (isCorrect) {
            this.score++;
        }

        return isCorrect;
    }

    handleTimeout(): void {
        // Mark current question as unanswered (null)
        this.userAnswers[this.currentQuestionIndex] = null;
        // Decrement score by 1 (but don't go below 0)
        this.score = Math.max(0, this.score - 1);
        // Don't auto-advance - let component handle navigation
    }

    completeQuiz(): void {
        this.isQuizCompleted = true;
    }

    resetQuiz(): void {
        this.isQuizStarted = false;
        this.currentQuestionIndex = -1;
        this.score = 0;
        this.isQuizCompleted = false;
        this.userAnswers = [];
    }

    getQuestionResult(questionIndex: number): {
        question: Question;
        userAnswer: number | null;
        isCorrect: boolean;
    } | null {
        if (questionIndex >= this.questions.length) {
            return null;
        }

        const question = this.questions[questionIndex];
        const userAnswer = this.userAnswers[questionIndex];
        const isCorrect = userAnswer !== null && userAnswer === question.correctAnswer;

        return {
            question,
            userAnswer,
            isCorrect
        };
    }

    getAllResults(): Array<{
        question: Question;
        userAnswer: number | null;
        isCorrect: boolean;
    }> {
        return this.questions.map((question, index) => {
            const userAnswer = this.userAnswers[index];
            const isCorrect = userAnswer !== null && userAnswer === question.correctAnswer;
            return {
                question,
                userAnswer,
                isCorrect
            };
        });
    }
}