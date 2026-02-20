import { Component, OnInit } from '@angular/core';
   import { CommonModule } from '@angular/common';
   import { Router } from '@angular/router';
   import { QuizService } from '../../services/quiz.service';
   import { Question } from '../../models/questions.interface';

   @Component({
     selector: 'app-final-review',
     standalone: true,
     imports: [CommonModule],
     templateUrl: './final-review.component.html',
     styleUrl: './final-review.component.css'
   })
   export class FinalReviewComponent implements OnInit {
    constructor(public quizService: QuizService, private router: Router) {}
    finalScore = 0;
    totalQuestions = 0;
    percentage = 0;
    results: { question: Question; userAnswer: number | null; isCorrect: boolean }[] = [];

    ngOnInit(): void {
        // Load results when component loads (user is already on /results)
        this.getResults();
    }

    getResults(): void {
        this.results = this.quizService.getAllResults();
        this.finalScore = this.quizService.score;
        this.totalQuestions = this.quizService.getTotalQuestions();
        this.percentage = this.totalQuestions > 0
            ? Math.round((this.finalScore / this.totalQuestions) * 100)
            : 0;
    }

    restartQuiz(): void {
        this.quizService.resetQuiz();
        this.router.navigate(['/intro']);
    }
   }